import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

type Client = SupabaseClient<Database>;
type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

export type FeedPost = {
  id: string;
  userId: string;
  caption: string;
  scene: "plains";
  likes: string;
  comments: number;
  tag: string;
  authorName: string;
  authorHandle: string;
  mediaUrl: string | null;
};

export async function fetchProfile(client: Client, userId: string): Promise<ProfileRow> {
  const { data, error } = await client
    .from("profiles")
    .select("id, username, display_name, bio, avatar_path, created_at, updated_at")
    .eq("id", userId)
    .single();
  if (error) throw error;
  return data;
}

export async function fetchFeed(client: Client, userId: string) {
  const { data: rows, error: postError } = await client
    .from("posts")
    .select("id, author_id, body, tags, media_path, created_at")
    .order("created_at", { ascending: false })
    .limit(40);
  if (postError) throw postError;
  if (!rows.length) return { posts: [] as FeedPost[], likedIds: [] as string[], followingIds: [] as string[] };

  const postIds = rows.map((row) => row.id);
  const authorIds = [...new Set(rows.map((row) => row.author_id))];
  const [profileResult, likeResult, followResult] = await Promise.all([
    client.from("profiles").select("id, username, display_name").in("id", authorIds),
    client.from("post_likes").select("post_id").eq("user_id", userId).in("post_id", postIds),
    client.from("follows").select("following_id").eq("follower_id", userId),
  ]);
  if (profileResult.error) throw profileResult.error;
  if (likeResult.error) throw likeResult.error;
  if (followResult.error) throw followResult.error;

  const profiles = new Map(profileResult.data.map((profile) => [profile.id, profile]));
  const mediaUrls = await Promise.all(rows.map(async (row) => {
    if (!row.media_path) return [row.id, null] as const;
    const { data, error } = await client.storage.from("post-media").createSignedUrl(row.media_path, 900);
    if (error) throw error;
    return [row.id, data.signedUrl] as const;
  }));
  const urlByPost = new Map(mediaUrls);

  return {
    posts: rows.map((row) => {
      const author = profiles.get(row.author_id);
      return {
        id: row.id,
        userId: row.author_id,
        caption: row.body,
        scene: "plains" as const,
        likes: "0",
        comments: 0,
        tag: row.tags[0] ?? "#minecraft",
        authorName: author?.display_name ?? "Jogador",
        authorHandle: author?.username ?? "jogador",
        mediaUrl: urlByPost.get(row.id) ?? null,
      };
    }),
    likedIds: likeResult.data.map((like) => like.post_id),
    followingIds: followResult.data.map((follow) => follow.following_id),
  };
}
