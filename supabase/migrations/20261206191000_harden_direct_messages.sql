create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

create or replace function private.can_send_direct_message(target_user uuid)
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

drop policy if exists "Users send messages as themselves when neither side blocked the other"
on public.direct_messages;

create policy "Users send messages as themselves when neither side blocked the other"
on public.direct_messages for insert to authenticated
with check (
  sender_id = (select auth.uid())
  and private.can_send_direct_message(recipient_id)
);

do $$
begin
  if to_regprocedure('public.can_send_direct_message(uuid)') is not null then
    execute 'revoke all on function public.can_send_direct_message(uuid) from public, anon, authenticated';
    execute 'drop function public.can_send_direct_message(uuid)';
  end if;
end;
$$;

revoke all on function public.touch_updated_at()
from public, anon, authenticated;
