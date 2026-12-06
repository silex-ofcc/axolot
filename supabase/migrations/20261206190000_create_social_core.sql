create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9_]{3,24}$'),
  display_name text not null check (char_length(display_name) between 2 and 40),
  bio text not null default '' check (char_length(bio) <= 160),
  avatar_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.follows (
  follower_id uuid not null references public.profiles (id) on delete cascade,
  following_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);

create index follows_following_id_idx on public.follows (following_id, follower_id);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 3000),
  tags text[] not null default array[]::text[] check (cardinality(tags) <= 5),
  media_path text,
  visibility text not null default 'public' check (visibility in ('public', 'followers')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (
    media_path is null
    or media_path ~ ('^' || author_id::text || '/[a-f0-9-]{36}\.(jpg|jpeg|png|webp)$')
  )
);

create index posts_feed_idx on public.posts (created_at desc);
create index posts_author_created_idx on public.posts (author_id, created_at desc);

create table public.post_likes (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create index post_likes_user_idx on public.post_likes (user_id, post_id);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index comments_post_created_idx on public.comments (post_id, created_at);

create table public.communities (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9-]{3,40}$'),
  name text not null check (char_length(name) between 2 and 60),
  description text not null default '' check (char_length(description) <= 500),
  created_at timestamptz not null default now()
);

create table public.community_members (
  community_id uuid not null references public.communities (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (community_id, user_id)
);

create index community_members_user_idx on public.community_members (user_id, community_id);

create table public.direct_messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles (id) on delete cascade,
  recipient_id uuid not null references public.profiles (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now(),
  check (sender_id <> recipient_id)
);

create index direct_messages_pair_created_idx
  on public.direct_messages (sender_id, recipient_id, created_at);
create index direct_messages_recipient_created_idx
  on public.direct_messages (recipient_id, sender_id, created_at);

create table public.user_blocks (
  blocker_id uuid not null references public.profiles (id) on delete cascade,
  blocked_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);

create table public.content_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles (id) on delete cascade,
  post_id uuid references public.posts (id) on delete set null,
  reported_user_id uuid references public.profiles (id) on delete set null,
  reason text not null check (char_length(reason) between 1 and 1000),
  created_at timestamptz not null default now(),
  check (post_id is not null or reported_user_id is not null)
);

create function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_touch_updated_at
before update on public.profiles
for each row execute function public.touch_updated_at();

create trigger posts_touch_updated_at
before update on public.posts
for each row execute function public.touch_updated_at();

revoke all on function public.touch_updated_at() from public, anon, authenticated;

create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  requested_username text;
  requested_name text;
begin
  requested_username := lower(coalesce(new.raw_user_meta_data ->> 'username', ''));
  if requested_username !~ '^[a-z0-9_]{3,24}$' then
    requested_username := 'player_' || substr(replace(new.id::text, '-', ''), 1, 12);
  end if;

  requested_name := btrim(coalesce(new.raw_user_meta_data ->> 'display_name', ''));
  if char_length(requested_name) < 2 or char_length(requested_name) > 40 then
    requested_name := 'Jogador';
  end if;

  begin
    insert into public.profiles (id, username, display_name)
    values (new.id, requested_username, requested_name)
    on conflict (id) do nothing;
  exception when unique_violation then
    insert into public.profiles (id, username, display_name)
    values (new.id, 'player_' || substr(replace(new.id::text, '-', ''), 1, 12), requested_name)
    on conflict (id) do nothing;
  end;

  return new;
end;
$$;

revoke all on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

create function private.can_send_direct_message(target_user uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select auth.uid() is not null
    and auth.uid() <> target_user
    and exists (
      select 1 from public.follows f
      where f.follower_id = auth.uid()
        and f.following_id = target_user
    )
    and not exists (
      select 1 from public.user_blocks b
      where (b.blocker_id = auth.uid() and b.blocked_id = target_user)
         or (b.blocker_id = target_user and b.blocked_id = auth.uid())
    );
$$;

revoke all on function private.can_send_direct_message(uuid) from public, anon;
grant execute on function private.can_send_direct_message(uuid) to authenticated;

alter table public.profiles enable row level security;
alter table public.follows enable row level security;
alter table public.posts enable row level security;
alter table public.post_likes enable row level security;
alter table public.comments enable row level security;
alter table public.communities enable row level security;
alter table public.community_members enable row level security;
alter table public.direct_messages enable row level security;
alter table public.user_blocks enable row level security;
alter table public.content_reports enable row level security;

revoke all on public.profiles, public.follows, public.posts, public.post_likes,
  public.comments, public.communities, public.community_members,
  public.direct_messages, public.user_blocks, public.content_reports
from anon, authenticated;

grant select on public.profiles, public.follows, public.posts, public.post_likes,
  public.comments, public.communities, public.community_members
to authenticated;
grant insert (username, display_name, bio, avatar_path), update (username, display_name, bio, avatar_path)
on public.profiles to authenticated;
grant insert (follower_id, following_id), delete on public.follows to authenticated;
grant insert (author_id, body, tags, media_path, visibility), update (body, tags, media_path, visibility), delete
on public.posts to authenticated;
grant insert (post_id, user_id), delete on public.post_likes to authenticated;
grant insert (post_id, author_id, body), delete on public.comments to authenticated;
grant insert (owner_id, slug, name, description), update (name, description), delete
on public.communities to authenticated;
grant insert (community_id, user_id), delete on public.community_members to authenticated;
grant select, insert, delete on public.direct_messages to authenticated;
grant select, insert, delete on public.user_blocks to authenticated;
grant insert (reporter_id, post_id, reported_user_id, reason) on public.content_reports to authenticated;

create policy "Profiles are visible to signed-in users"
on public.profiles for select to authenticated
using (true);

create policy "Users update their own profile"
on public.profiles for update to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

create policy "Users can view follow edges involving themselves"
on public.follows for select to authenticated
using ((select auth.uid()) = follower_id or (select auth.uid()) = following_id);

create policy "Users follow from their own account"
on public.follows for insert to authenticated
with check ((select auth.uid()) = follower_id);

create policy "Users unfollow from their own account"
on public.follows for delete to authenticated
using ((select auth.uid()) = follower_id);

create policy "Users can read public posts and followed creators"
on public.posts for select to authenticated
using (
  visibility = 'public'
  or author_id = (select auth.uid())
  or (
    visibility = 'followers'
    and exists (
      select 1 from public.follows f
      where f.follower_id = (select auth.uid())
        and f.following_id = posts.author_id
    )
  )
);

create policy "Users create posts for themselves"
on public.posts for insert to authenticated
with check ((select auth.uid()) = author_id);

create policy "Users edit their own posts"
on public.posts for update to authenticated
using ((select auth.uid()) = author_id)
with check ((select auth.uid()) = author_id);

create policy "Users delete their own posts"
on public.posts for delete to authenticated
using ((select auth.uid()) = author_id);

create policy "Likes are visible on readable posts"
on public.post_likes for select to authenticated
using (
  exists (select 1 from public.posts p where p.id = post_id)
);

create policy "Users like readable posts as themselves"
on public.post_likes for insert to authenticated
with check (
  user_id = (select auth.uid())
  and exists (select 1 from public.posts p where p.id = post_id)
);

create policy "Users remove their own likes"
on public.post_likes for delete to authenticated
using (user_id = (select auth.uid()));

create policy "Comments are visible on readable posts"
on public.comments for select to authenticated
using (exists (select 1 from public.posts p where p.id = post_id));

create policy "Users comment on readable posts as themselves"
on public.comments for insert to authenticated
with check (
  author_id = (select auth.uid())
  and exists (select 1 from public.posts p where p.id = post_id)
);

create policy "Users delete their own comments"
on public.comments for delete to authenticated
using (author_id = (select auth.uid()));

create policy "Communities are visible to signed-in users"
on public.communities for select to authenticated
using (true);

create policy "Users create communities as themselves"
on public.communities for insert to authenticated
with check ((select auth.uid()) = owner_id);

create policy "Owners update their communities"
on public.communities for update to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Owners delete their communities"
on public.communities for delete to authenticated
using ((select auth.uid()) = owner_id);

create policy "Memberships are visible to signed-in users"
on public.community_members for select to authenticated
using (true);

create policy "Users join communities as themselves"
on public.community_members for insert to authenticated
with check (
  user_id = (select auth.uid())
  and exists (select 1 from public.communities c where c.id = community_id)
);

create policy "Users leave communities themselves"
on public.community_members for delete to authenticated
using (user_id = (select auth.uid()));

create policy "Only message participants can read messages"
on public.direct_messages for select to authenticated
using ((select auth.uid()) in (sender_id, recipient_id));

create policy "Users send messages as themselves when neither side blocked the other"
on public.direct_messages for insert to authenticated
with check (
  sender_id = (select auth.uid())
  and private.can_send_direct_message(recipient_id)
);

create policy "Senders can delete their own messages"
on public.direct_messages for delete to authenticated
using ((select auth.uid()) = sender_id);

create policy "Users can view blocks they created"
on public.user_blocks for select to authenticated
using ((select auth.uid()) = blocker_id);

create policy "Users create blocks for themselves"
on public.user_blocks for insert to authenticated
with check ((select auth.uid()) = blocker_id);

create policy "Users remove their own blocks"
on public.user_blocks for delete to authenticated
using ((select auth.uid()) = blocker_id);

create policy "Signed-in users can submit content reports"
on public.content_reports for insert to authenticated
with check ((select auth.uid()) = reporter_id);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'post-media',
  'post-media',
  false,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Users upload media only to their own folder"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'post-media'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users read media attached to readable posts or their own folder"
on storage.objects for select to authenticated
using (
  bucket_id = 'post-media'
  and (
    (storage.foldername(name))[1] = (select auth.uid())::text
    or exists (select 1 from public.posts p where p.media_path = storage.objects.name)
  )
);

create policy "Users update media only in their own folder"
on storage.objects for update to authenticated
using (
  bucket_id = 'post-media'
  and (storage.foldername(name))[1] = (select auth.uid())::text
)
with check (
  bucket_id = 'post-media'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users delete media only from their own folder"
on storage.objects for delete to authenticated
using (
  bucket_id = 'post-media'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);
