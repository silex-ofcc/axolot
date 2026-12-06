import { StatusBar } from "expo-status-bar";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import type { Session } from "@supabase/supabase-js";
import AuthScreen from "./src/components/AuthScreen";
import { fetchFeed, fetchProfile, type FeedPost } from "./lib/social";
import { isSupabaseConfigured, supabase } from "./lib/supabase";

type Screen =
  | "home"
  | "explore"
  | "videos"
  | "communities"
  | "profile"
  | "messages"
  | "notifications"
  | "studio"
  | "settings";
type Scene = "plains" | "village" | "cave" | "nether" | "ocean" | "art";

type User = {
  id: string;
  name: string;
  handle: string;
  color: string;
  initials: string;
};

type Post = FeedPost;

const ACCENT = "#e8a0a8";
const USERS: User[] = [
  { id: "bia", name: "Bia Thumbs", handle: "biathumbs", color: "#b28c43", initials: "BT" },
  { id: "lobo", name: "Lobo das Cavernas", handle: "lobodascavernas", color: "#557889", initials: "LC" },
  { id: "reino", name: "Equipe Reino de Pedra", handle: "reinodepedra", color: "#718951", initials: "RP" },
  { id: "mare", name: "Estúdio Maré", handle: "estudiomare", color: "#397d99", initials: "EM" },
  { id: "pixel", name: "Pixelmar", handle: "pixelmar", color: "#9b657c", initials: "PX" },
];

const COMMUNITIES = [
  { id: "redstone", name: "Redstone", description: "Circuitos, fazendas automáticas e engenhocas.", members: "18,2 mil", scene: "cave" as Scene },
  { id: "builds", name: "Construções", description: "Do cottage ao castelo. Mostre sua obra.", members: "42,9 mil", scene: "village" as Scene },
  { id: "survival", name: "Survival", description: "Séries, seeds e histórias de sobrevivência.", members: "31,4 mil", scene: "plains" as Scene },
  { id: "design", name: "Design e Studio", description: "Thumbnails, skins, banners e identidade.", members: "7,3 mil", scene: "art" as Scene },
];

const VIDEOS = [
  { userId: "lobo", title: "Uma caverna cheia de segredos", scene: "cave" as Scene, views: "12,4 mil" },
  { userId: "reino", title: "Construindo uma vila em 60 segundos", scene: "village" as Scene, views: "8,1 mil" },
  { userId: "pixel", title: "Portal do Nether: do zero ao épico", scene: "nether" as Scene, views: "5,6 mil" },
];

const SCREENS: Screen[] = ["home", "explore", "videos", "communities", "profile", "messages", "notifications", "studio", "settings"];
export const isScreen = (value: unknown): value is Screen => typeof value === "string" && SCREENS.some((screen) => screen === value);

const CONVERSATIONS = [
  { userId: "lobo", message: "Você viu aquela caverna?", time: "12 min" },
  { userId: "reino", message: "Obrigado pela inspiração!", time: "1 h" },
  { userId: "mare", message: "Adorei as cores do seu mundo", time: "Ontem" },
];

const getUser = (id: string) => USERS.find((user) => user.id === id) ?? USERS[0];

function Avatar({ user, size = 44 }: { user: User; size?: number }) {
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: user.color }]}>
      <Text style={[styles.avatarText, { fontSize: Math.max(11, size * 0.29) }]}>{user.initials}</Text>
    </View>
  );
}

function PixelMark() {
  return (
    <View style={styles.pixelMark} accessibilityLabel="Axolot">
      <View style={[styles.pixel, styles.pixelEarLeft]} />
      <View style={[styles.pixel, styles.pixelHead]} />
      <View style={[styles.pixel, styles.pixelEarRight]} />
      <View style={[styles.pixel, styles.pixelEyeLeft]} />
      <View style={[styles.pixel, styles.pixelEyeRight]} />
      <View style={[styles.pixel, styles.pixelMouth]} />
    </View>
  );
}

function SceneArt({ scene, height = 190 }: { scene: Scene; height?: number }) {
  const palettes: Record<Scene, { sky: string; far: string; ground: string; soil: string; accent: string }> = {
    plains: { sky: "#526c63", far: "#6d8b63", ground: "#789c54", soil: "#795941", accent: "#d8c780" },
    village: { sky: "#6b5860", far: "#a77a63", ground: "#71874b", soil: "#795941", accent: "#d8b17a" },
    cave: { sky: "#252b32", far: "#3d4149", ground: "#282d34", soil: "#17191d", accent: "#e56e48" },
    nether: { sky: "#471f29", far: "#74353a", ground: "#652c34", soil: "#351820", accent: "#ed7040" },
    ocean: { sky: "#365d77", far: "#467f94", ground: "#39718a", soil: "#273f55", accent: "#d6c586" },
    art: { sky: "#443950", far: "#8e759a", ground: "#8b7292", soil: "#58455f", accent: "#d9c3d9" },
  };
  const colors = palettes[scene];

  return (
    <View style={[styles.scene, { height, backgroundColor: colors.sky }]}>
      <View style={[styles.sceneSun, { backgroundColor: colors.accent }]} />
      <View style={[styles.sceneHorizon, { backgroundColor: colors.far }]} />
      <View style={[styles.sceneHillBack, { backgroundColor: colors.ground }]} />
      <View style={[styles.sceneHillFront, { backgroundColor: colors.soil }]} />
      <View style={[styles.sceneBlock, styles.sceneBlockOne, { backgroundColor: colors.ground }]} />
      <View style={[styles.sceneBlock, styles.sceneBlockTwo, { backgroundColor: colors.far }]} />
      <View style={[styles.sceneBlock, styles.sceneBlockThree, { backgroundColor: colors.accent }]} />
      <View style={styles.sceneLabel}>
        <Text style={styles.sceneLabelText}>MUNDO AXOLOT</Text>
      </View>
    </View>
  );
}

function Pill({
  label,
  active = false,
  onPress,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.pill, active && styles.pillActive]}>
      <Text style={[styles.pillText, active && styles.pillTextActive]}>{label}</Text>
    </Pressable>
  );
}

function HeaderButton({ label, onPress, badge }: { label: string; onPress: () => void; badge?: boolean }) {
  return (
    <Pressable style={styles.headerButton} onPress={onPress} accessibilityRole="button" accessibilityLabel={label}>
      <Text style={styles.headerButtonText}>{label === "Mensagens" ? "✉" : "♧"}</Text>
      {badge && <View style={styles.badge} />}
    </Pressable>
  );
}

function PostCard({
  post,
  liked,
  saved,
  onLike,
  onSave,
}: {
  post: Post;
  liked: boolean;
  saved: boolean;
  onLike: () => void;
  onSave: () => void;
}) {
  const fallback = getUser(post.userId);
  const user = { ...fallback, name: post.authorName, handle: post.authorHandle, initials: post.authorName.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase() };

  return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <Avatar user={user} size={40} />
        <View style={styles.postUserInfo}>
          <Text style={styles.postName}>{user.name}</Text>
          <Text style={styles.mutedText}>@{user.handle} · 2 h</Text>
        </View>
        <Pressable accessibilityLabel="Mais opções"><Text style={styles.moreButton}>•••</Text></Pressable>
      </View>
      <Text style={styles.postCaption}>{post.caption}</Text>
      {post.mediaUrl ? (
        <Image source={{ uri: post.mediaUrl }} style={{ width: "100%", height: 190, borderRadius: 12 }} resizeMode="cover" accessibilityLabel="Mídia da publicação" />
      ) : (
        <SceneArt scene={post.scene} />
      )}
      <View style={styles.postActions}>
        <Pressable onPress={onLike} style={styles.actionButton} accessibilityRole="button" accessibilityLabel="Curtir publicação">
          <Text style={[styles.actionIcon, liked && styles.likedIcon]}>{liked ? "♥" : "♡"}</Text>
          <Text style={styles.actionText}>{liked ? "Curtido" : post.likes}</Text>
        </Pressable>
        <Pressable style={styles.actionButton} accessibilityRole="button" accessibilityLabel="Ver comentários">
          <Text style={styles.actionIcon}>◯</Text>
          <Text style={styles.actionText}>{post.comments}</Text>
        </Pressable>
        <Pressable style={styles.actionButton} accessibilityRole="button" accessibilityLabel="Compartilhar">
          <Text style={styles.actionIcon}>↗</Text>
          <Text style={styles.actionText}>Enviar</Text>
        </Pressable>
        <Pressable onPress={onSave} style={styles.saveButton} accessibilityRole="button" accessibilityLabel="Salvar publicação">
          <Text style={[styles.actionIcon, saved && styles.savedIcon]}>{saved ? "▣" : "▢"}</Text>
        </Pressable>
      </View>
      <Text style={styles.postTag}>{post.tag}</Text>
    </View>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.screenTitle}>{title}</Text>
      {subtitle ? <Text style={styles.mutedText}>{subtitle}</Text> : null}
    </View>
  );
}

function EmptyHint({ text }: { text: string }) {
  return (
    <View style={styles.emptyHint}>
      <Text style={styles.emptyHintText}>{text}</Text>
    </View>
  );
}

export default function App() {
  const router = useRouter();
  const params = useLocalSearchParams<{ screen?: string }>();
  const screen: Screen = isScreen(params.screen) ? params.screen : "home";
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState("");
  const [profile, setProfile] = useState<{ username: string; display_name: string; bio: string } | null>(null);
  const [likes, setLikes] = useState<string[]>([]);
  const [savedPosts, setSavedPosts] = useState<string[]>([]);
  const [joinedCommunities, setJoinedCommunities] = useState<string[]>(["redstone"]);
  const [followedUsers, setFollowedUsers] = useState<string[]>([]);
  const [feedFilter, setFeedFilter] = useState("Para você");
  const [search, setSearch] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [feedRevision, setFeedRevision] = useState(0);
  const [feedLoading, setFeedLoading] = useState(false);
  const [feedError, setFeedError] = useState("");
  const [createVisible, setCreateVisible] = useState(false);
  const [newCaption, setNewCaption] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [chatDraft, setChatDraft] = useState("");
  const [sentMessages, setSentMessages] = useState<Record<string, string[]>>({});
  const [profileTab, setProfileTab] = useState("Publicações");
  const [privateProfile, setPrivateProfile] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setAuthReady(true);
      return;
    }

    let active = true;
    const client = supabase;
    void client.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setAuthError(error.message);
      setSession(data.session);
      setAuthReady(true);
    });
    const { data: { subscription } } = client.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setAuthReady(true);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const client = supabase;
    const userId = session?.user.id;
    if (!client || !userId) {
      setPosts([]);
      setLikes([]);
      setFollowedUsers([]);
      setProfile(null);
      return;
    }

    let active = true;
    setFeedLoading(true);
    setFeedError("");
    void Promise.all([fetchProfile(client, userId), fetchFeed(client, userId)])
      .then(([nextProfile, feed]) => {
        if (!active) return;
        setProfile(nextProfile);
        setPosts(feed.posts);
        setLikes(feed.likedIds);
        setFollowedUsers(feed.followingIds);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        setFeedError(cause instanceof Error ? cause.message : "Não foi possível carregar o conteúdo.");
      })
      .finally(() => {
        if (active) setFeedLoading(false);
      });

    return () => {
      active = false;
    };
  }, [session?.user.id, feedRevision]);

  const visiblePosts = useMemo(() => {
    if (feedFilter === "Seguindo") return posts.filter((post) => followedUsers.includes(post.userId));
    if (feedFilter === "Comunidade") return posts.filter((post) => post.tag !== "#minecraft");
    if (feedFilter === "Marketplace") return [];
    return posts;
  }, [feedFilter, followedUsers, posts]);

  const toggleLike = async (id: string) => {
    const client = supabase;
    const userId = session?.user.id;
    if (!client || !userId) return;
    const wasLiked = likes.includes(id);
    setLikes((current) => wasLiked ? current.filter((value) => value !== id) : [...current, id]);
    try {
      const result = wasLiked
        ? await client.from("post_likes").delete().eq("post_id", id).eq("user_id", userId)
        : await client.from("post_likes").insert({ post_id: id, user_id: userId });
      if (result.error) throw result.error;
    } catch (cause) {
      setLikes((current) => wasLiked ? [...current, id] : current.filter((value) => value !== id));
      Alert.alert("Não foi possível curtir", cause instanceof Error ? cause.message : "Tente novamente.");
    }
  };

  const toggleSaved = (id: string) => {
    setSavedPosts((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  };

  const navigate = (next: Screen) => {
    if (next !== "messages") setSelectedChat(null);
    router.replace({ pathname: "/[screen]", params: { screen: next } });
  };

  const publishPost = async () => {
    const caption = newCaption.trim();
    if (!caption) {
      Alert.alert("Escreva uma legenda", "Adicione um texto antes de publicar.");
      return;
    }
    const client = supabase;
    const userId = session?.user.id;
    if (!client || !userId || publishing) return;
    setPublishing(true);
    const tags = [...caption.matchAll(/#[a-zA-Z0-9_]{2,30}/g)].slice(0, 5).map(([tag]) => tag.toLowerCase());
    try {
      const { error } = await client.from("posts").insert({
        author_id: userId,
        body: caption,
        tags,
        visibility: "public",
      });
      if (error) throw error;
    } catch (cause) {
      Alert.alert("Não foi possível publicar", cause instanceof Error ? cause.message : "Tente novamente.");
      return;
    } finally {
      setPublishing(false);
    }
    setNewCaption("");
    setFeedFilter("Para você");
    setCreateVisible(false);
    setFeedRevision((revision) => revision + 1);
    router.replace({ pathname: "/[screen]", params: { screen: "home" } });
  };

  const sendMessage = () => {
    const message = chatDraft.trim();
    if (!message || !selectedChat) return;
    setSentMessages((current) => ({
      ...current,
      [selectedChat]: [...(current[selectedChat] ?? []), message],
    }));
    setChatDraft("");
  };

  const toggleCommunity = (id: string) => {
    setJoinedCommunities((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  };

  const toggleFollow = (id: string) => {
    setFollowedUsers((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  };

  if (!authReady) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" />
        <View style={styles.authLoading}><Text style={styles.mutedText}>Conectando ao Axolot…</Text></View>
      </SafeAreaView>
    );
  }
  if (!session) {
    return <AuthScreen client={supabase} authError={authError} />;
  }

  const renderHome = () => (
    <>
      <SectionTitle title="Seu mundo, sua comunidade." subtitle="Um lugar para quem vive Minecraft." />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillRow}>
        {["Para você", "Seguindo", "Comunidade", "Marketplace"].map((item) => (
          <Pill key={item} label={item} active={feedFilter === item} onPress={() => setFeedFilter(item)} />
        ))}
      </ScrollView>
      <View style={styles.storiesRow}>
        <Pressable style={styles.storyItem} onPress={() => setCreateVisible(true)}>
          <View style={styles.addStory}><Text style={styles.addStoryText}>＋</Text></View>
          <Text style={styles.storyLabel}>Seu instante</Text>
        </Pressable>
        {USERS.slice(1).map((user) => (
          <Pressable key={user.id} style={styles.storyItem} onPress={() => navigate("profile")}>
            <View style={styles.storyRing}><Avatar user={user} size={52} /></View>
            <Text style={styles.storyLabel}>{user.handle.length > 10 ? `${user.handle.slice(0, 9)}…` : user.handle}</Text>
          </Pressable>
        ))}
      </View>
      {visiblePosts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          liked={likes.includes(post.id)}
          saved={savedPosts.includes(post.id)}
          onLike={() => toggleLike(post.id)}
          onSave={() => toggleSaved(post.id)}
        />
      ))}
      {feedError ? <EmptyHint text={`Erro ao carregar o feed: ${feedError}`} /> : null}
      {feedLoading ? <EmptyHint text="Carregando publicações…" /> : null}
      {!feedLoading && !feedError && visiblePosts.length === 0 && <EmptyHint text="Ainda não há publicações nesta aba." />}
    </>
  );

  const renderExplore = () => {
    const results = posts.filter((post) => {
      const user = { ...getUser(post.userId), name: post.authorName };
      const term = search.trim().toLowerCase();
      return !term || `${post.caption} ${post.tag} ${user.name} ${post.authorHandle}`.toLowerCase().includes(term);
    });

    return (
      <>
        <SectionTitle title="Explorar" subtitle="Encontre ideias para o próximo mundo." />
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput value={search} onChangeText={setSearch} placeholder="Buscar criadores e construções" placeholderTextColor="#8c8c96" style={styles.searchInput} />
        </View>
        <Text style={styles.sectionHeading}>Em destaque</Text>
        <View style={styles.featuredCard}>
          <SceneArt scene="village" height={150} />
          <View style={styles.featuredCopy}>
            <Text style={styles.featuredKicker}>DESAFIO DA SEMANA</Text>
            <Text style={styles.featuredTitle}>Construa seu lugar favorito</Text>
          </View>
        </View>
        <Text style={styles.sectionHeading}>Inspiração da comunidade</Text>
        <View style={styles.exploreGrid}>
          {results.map((post) => (
            <Pressable key={post.id} style={styles.exploreTile} onPress={() => navigate("home")}>
              <SceneArt scene={post.scene} height={138} />
              <Text style={styles.exploreTileText} numberOfLines={2}>{post.caption}</Text>
              <Text style={styles.mutedText}>{getUser(post.userId).name}</Text>
            </Pressable>
          ))}
        </View>
        {results.length === 0 && <EmptyHint text="Nenhum resultado. Tente outra busca." />}
      </>
    );
  };

  const renderVideos = () => (
    <>
      <SectionTitle title="Vídeos" subtitle="Construções, ideias e aventuras em poucos segundos." />
      {VIDEOS.map((video) => {
        const user = getUser(video.userId);
        const key = `video-${video.userId}`;
        return (
          <View key={key} style={styles.videoCard}>
            <SceneArt scene={video.scene} height={300} />
            <View style={styles.videoOverlay}>
              <View style={styles.playCircle}><Text style={styles.playIcon}>▶</Text></View>
              <Text style={styles.videoTitle}>{video.title}</Text>
            </View>
            <View style={styles.videoFooter}>
              <View style={styles.videoCreator}><Avatar user={user} size={34} /><Text style={styles.videoCreatorName}>{user.name}</Text></View>
              <Text style={styles.videoViews}>♡ {video.views}</Text>
            </View>
          </View>
        );
      })}
    </>
  );

  const renderCommunities = () => (
    <>
      <SectionTitle title="Comunidades" subtitle="Encontre seu grupo de jogo." />
      <View style={styles.communityIntro}>
        <Text style={styles.communityIntroText}>Converse, compartilhe builds e aprenda junto com outros jogadores.</Text>
        <Pressable style={styles.smallAction} onPress={() => Alert.alert("Em breve", "A criação de comunidades estará disponível em uma próxima versão.")}>
          <Text style={styles.smallActionText}>＋ Criar</Text>
        </Pressable>
      </View>
      {COMMUNITIES.map((community) => {
        const joined = joinedCommunities.includes(community.id);
        return (
          <View key={community.id} style={styles.communityCard}>
            <SceneArt scene={community.scene} height={118} />
            <View style={styles.communityContent}>
              <View style={styles.communityTitleRow}>
                <Text style={styles.communityName}>{community.name}</Text>
                <Text style={styles.communityMembers}>{community.members} membros</Text>
              </View>
              <Text style={styles.mutedText}>{community.description}</Text>
              <Pressable onPress={() => toggleCommunity(community.id)} style={[styles.joinButton, joined && styles.joinedButton]}>
                <Text style={[styles.joinButtonText, joined && styles.joinedButtonText]}>{joined ? "Participando" : "Participar"}</Text>
              </Pressable>
            </View>
          </View>
        );
      })}
    </>
  );

  const renderProfile = () => (
    <>
      <View style={styles.profileCover}>
        <SceneArt scene="plains" height={168} />
        <View style={styles.profileAvatarWrap}><Avatar user={{ ...USERS[0], name: profile?.display_name ?? session.user.user_metadata.display_name ?? "Jogador", handle: profile?.username ?? "jogador" }} size={78} /></View>
        <Pressable style={styles.profileSettings} onPress={() => navigate("settings")}><Text style={styles.profileSettingsText}>⚙</Text></Pressable>
      </View>
      <View style={styles.profileInfo}>
        <View style={styles.profileNameRow}>
          <View><Text style={styles.profileName}>{profile?.display_name ?? session.user.user_metadata.display_name ?? "Jogador"}</Text><Text style={styles.mutedText}>@{profile?.username ?? "jogador"}</Text></View>
          <Pressable style={styles.outlineButton} onPress={() => Alert.alert("Perfil", "A edição do perfil será conectada numa próxima etapa.")}><Text style={styles.outlineButtonText}>Editar perfil</Text></Pressable>
        </View>
        <Text style={styles.profileBio}>{profile?.bio || "Conte sua história de Minecraft para a comunidade."}</Text>
        <Text style={styles.profileLink}>⌖  Brasil  ·  axolot.app/biathumbs</Text>
        <View style={styles.profileStats}>
          <View><Text style={styles.statNumber}>{posts.length + 18}</Text><Text style={styles.mutedText}>publicações</Text></View>
          <View><Text style={styles.statNumber}>2.4 mil</Text><Text style={styles.mutedText}>seguidores</Text></View>
          <View><Text style={styles.statNumber}>386</Text><Text style={styles.mutedText}>seguindo</Text></View>
        </View>
        <View style={styles.profileQuickLinks}>
          <Pressable style={styles.profileLinkCard} onPress={() => navigate("studio")}><Text style={styles.quickLinkIcon}>✦</Text><Text style={styles.profileLinkTitle}>Meu Studio</Text><Text style={styles.mutedText}>Portfólio do criador</Text></Pressable>
          <Pressable style={styles.profileLinkCard} onPress={() => setProfileTab("Salvos")}><Text style={styles.quickLinkIcon}>▣</Text><Text style={styles.profileLinkTitle}>Itens salvos</Text><Text style={styles.mutedText}>{savedPosts.length} publicações</Text></Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillRow}>
          {["Publicações", "Vídeos", "Salvos"].map((item) => <Pill key={item} label={item} active={profileTab === item} onPress={() => setProfileTab(item)} />)}
        </ScrollView>
        <View style={styles.exploreGrid}>
          {(profileTab === "Salvos" ? posts.filter((post) => savedPosts.includes(post.id)) : posts.slice(0, 4)).map((post) => (
            <View key={post.id} style={styles.profileTile}><SceneArt scene={post.scene} height={126} /></View>
          ))}
        </View>
        {profileTab === "Salvos" && savedPosts.length === 0 && <EmptyHint text="As publicações que você salvar aparecem aqui." />}
      </View>
    </>
  );

  const renderMessages = () => {
    if (selectedChat) {
      const user = getUser(selectedChat);
      const messages = sentMessages[selectedChat] ?? [];
      return (
        <KeyboardAvoidingView style={styles.chatScreen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <View style={styles.chatHeader}>
            <Pressable onPress={() => setSelectedChat(null)} style={styles.backButton}><Text style={styles.backButtonText}>‹</Text></Pressable>
            <Avatar user={user} size={38} />
            <View style={styles.chatHeaderInfo}><Text style={styles.postName}>{user.name}</Text><Text style={styles.mutedText}>Ativo agora</Text></View>
          </View>
          <ScrollView contentContainerStyle={styles.chatMessages}>
            <View style={styles.messageBubbleOther}><Text style={styles.messageText}>Oi! Como está ficando seu próximo projeto?</Text></View>
            {messages.map((message, index) => <View key={`${index}-${message}`} style={styles.messageBubbleMine}><Text style={styles.messageText}>{message}</Text></View>)}
          </ScrollView>
          <View style={styles.chatComposer}>
            <TextInput value={chatDraft} onChangeText={setChatDraft} placeholder="Escreva uma mensagem" placeholderTextColor="#8c8c96" style={styles.chatInput} onSubmitEditing={sendMessage} returnKeyType="send" />
            <Pressable onPress={sendMessage} style={styles.sendButton}><Text style={styles.sendButtonText}>↑</Text></Pressable>
          </View>
        </KeyboardAvoidingView>
      );
    }

    return (
      <>
        <SectionTitle title="Mensagens" subtitle="Converse com sua comunidade." />
        <View style={styles.searchBox}><Text style={styles.searchIcon}>⌕</Text><TextInput placeholder="Buscar conversas" placeholderTextColor="#8c8c96" style={styles.searchInput} /></View>
        <Text style={styles.sectionHeading}>Recentes</Text>
        {CONVERSATIONS.map((conversation) => {
          const user = getUser(conversation.userId);
          return (
            <Pressable key={user.id} style={styles.conversationRow} onPress={() => setSelectedChat(user.id)}>
              <Avatar user={user} size={50} />
              <View style={styles.conversationCopy}><Text style={styles.postName}>{user.name}</Text><Text style={styles.mutedText} numberOfLines={1}>{conversation.message}</Text></View>
              <Text style={styles.conversationTime}>{conversation.time}</Text>
            </Pressable>
          );
        })}
      </>
    );
  };

  const renderNotifications = () => (
    <>
      <SectionTitle title="Notificações" subtitle="O que está acontecendo no seu mundo." />
      <Text style={styles.sectionHeading}>Hoje</Text>
      {[
        { userId: "lobo", text: "começou a seguir você", time: "12 min" },
        { userId: "reino", text: "e outras 38 pessoas curtiram sua publicação", time: "1 h" },
        { userId: "mare", text: "comentou: “Esse contraste ficou ótimo.”", time: "2 h" },
      ].map((item) => {
        const user = getUser(item.userId);
        return <View key={item.userId} style={styles.notificationRow}><Avatar user={user} size={46} /><View style={styles.notificationCopy}><Text style={styles.notificationText}><Text style={styles.postName}>{user.name}</Text> {item.text}</Text><Text style={styles.mutedText}>{item.time}</Text></View><View style={styles.notificationDot} /></View>;
      })}
      <Text style={styles.sectionHeading}>Esta semana</Text>
      {[
        { userId: "pixel", text: "respondeu seu comentário", time: "2 d" },
        { userId: "lobo", text: "enviou uma mensagem", time: "3 d" },
        { userId: "reino", text: "começou a seguir você", time: "5 d" },
      ].map((item) => {
        const user = getUser(item.userId);
        return <View key={`${item.userId}-${item.time}`} style={styles.notificationRow}><Avatar user={user} size={46} /><View style={styles.notificationCopy}><Text style={styles.notificationText}><Text style={styles.postName}>{user.name}</Text> {item.text}</Text><Text style={styles.mutedText}>{item.time}</Text></View></View>;
      })}
    </>
  );

  const renderStudio = () => (
    <>
      <SectionTitle title="Studio" subtitle="Seu espaço de criação." />
      <View style={styles.studioHero}><SceneArt scene="art" height={210} /><View style={styles.studioBadge}><Text style={styles.studioBadgeText}>PORTFÓLIO DO CRIADOR</Text></View></View>
      <Text style={styles.studioTitle}>{profile?.display_name ?? session.user.user_metadata.display_name ?? "Seu Studio"}</Text>
      <Text style={styles.studioLead}>Identidade visual para quem transforma ideias em mundos.</Text>
      <View style={styles.studioTags}><Pill label="Thumbnails" /><Pill label="Banners" /><Pill label="Logos" /></View>
      <Text style={styles.sectionHeading}>Trabalhos em destaque</Text>
      <View style={styles.exploreGrid}>
        {["village", "nether", "ocean", "art"].map((scene) => <View key={scene} style={styles.profileTile}><SceneArt scene={scene as Scene} height={132} /></View>)}
      </View>
      <Pressable style={styles.primaryButton} onPress={() => Alert.alert("Studio", "O formulário de orçamento estará disponível em uma próxima etapa.")}><Text style={styles.primaryButtonText}>Pedir orçamento</Text></Pressable>
    </>
  );

  const renderSettings = () => (
    <>
      <SectionTitle title="Configurações" subtitle="Personalize sua experiência." />
      <Text style={styles.sectionHeading}>Aparência</Text>
      <View style={styles.settingRow}>
        <View><Text style={styles.settingTitle}>Tema</Text><Text style={styles.mutedText}>Aparência escura do Axolot</Text></View>
        <Text style={styles.settingValue}>Escuro</Text>
      </View>
      <Text style={styles.sectionHeading}>Privacidade</Text>
      <Pressable style={styles.settingRow} onPress={() => setPrivateProfile((value) => !value)}>
        <View><Text style={styles.settingTitle}>Perfil privado</Text><Text style={styles.mutedText}>Controlar quem vê suas publicações</Text></View>
        <View style={[styles.toggle, privateProfile && styles.toggleOn]}><View style={[styles.toggleKnob, privateProfile && styles.toggleKnobOn]} /></View>
      </Pressable>
      <View style={styles.settingsNote}><Text style={styles.settingsNoteTitle}>Protótipo de interface</Text><Text style={styles.mutedText}>Estas preferências são apenas demonstração e ainda não são salvas após fechar o app.</Text></View>
      <Pressable style={styles.outlineButton} onPress={() => navigate("profile")}><Text style={styles.outlineButtonText}>Voltar ao perfil</Text></Pressable>
      <Pressable style={styles.signOutButton} onPress={async () => {
        try {
          const { error } = await supabase!.auth.signOut();
          if (error) throw error;
        } catch (cause) {
          Alert.alert("Não foi possível sair", cause instanceof Error ? cause.message : "Tente novamente.");
        }
      }}><Text style={styles.signOutText}>Sair da conta</Text></Pressable>
    </>
  );

  const renderScreen = () => {
    switch (screen) {
      case "home": return renderHome();
      case "explore": return renderExplore();
      case "videos": return renderVideos();
      case "communities": return renderCommunities();
      case "profile": return renderProfile();
      case "messages": return renderMessages();
      case "notifications": return renderNotifications();
      case "studio": return renderStudio();
      case "settings": return renderSettings();
    }
  };

  const navItems: { key: Screen; icon: string; label: string }[] = [
    { key: "home", icon: "⌂", label: "Início" },
    { key: "explore", icon: "⌕", label: "Explorar" },
    { key: "videos", icon: "▷", label: "Vídeos" },
    { key: "communities", icon: "◇", label: "Grupos" },
    { key: "profile", icon: "◉", label: "Perfil" },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.app}>
        <View style={styles.topBar}>
          <Pressable style={styles.brand} onPress={() => navigate("home")}>
            <PixelMark />
            <Text style={styles.brandName}>axolot</Text>
          </Pressable>
          <View style={styles.topBarActions}>
            <HeaderButton label="Mensagens" onPress={() => navigate("messages")} badge />
            <HeaderButton label="Notificações" onPress={() => navigate("notifications")} badge />
          </View>
        </View>
        <ScrollView
          key={`${screen}-${selectedChat ?? ""}`}
          style={styles.content}
          contentContainerStyle={screen === "messages" && selectedChat ? styles.chatPage : styles.contentContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {renderScreen()}
        </ScrollView>
        {screen !== "messages" || !selectedChat ? (
          <View style={styles.bottomBar}>
            {navItems.map((item) => {
              const active = screen === item.key;
              return (
                <Pressable key={item.key} onPress={() => navigate(item.key)} style={styles.navItem}>
                  <Text style={[styles.navIcon, active && styles.navIconActive]}>{item.icon}</Text>
                  <Text style={[styles.navLabel, active && styles.navLabelActive]}>{item.label}</Text>
                </Pressable>
              );
            })}
            <Pressable onPress={() => setCreateVisible(true)} style={styles.createButton} accessibilityLabel="Criar publicação">
              <Text style={styles.createButtonText}>＋</Text>
            </Pressable>
          </View>
        ) : null}
      </View>
      <Modal visible={createVisible} transparent animationType="slide" onRequestClose={() => setCreateVisible(false)}>
        <KeyboardAvoidingView style={styles.modalBackdrop} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <View style={styles.createSheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Nova publicação</Text>
              <Pressable onPress={() => setCreateVisible(false)}><Text style={styles.closeButton}>×</Text></Pressable>
            </View>
            <Text style={styles.mutedText}>Compartilhe uma ideia com a comunidade.</Text>
            <TextInput
              value={newCaption}
              onChangeText={setNewCaption}
              style={styles.captionInput}
              placeholder="O que você está construindo?"
              placeholderTextColor="#8c8c96"
              multiline
              maxLength={240}
              textAlignVertical="top"
            />
            <Pressable style={[styles.primaryButton, publishing && styles.primaryDisabled]} onPress={publishPost} disabled={publishing}>
              <Text style={styles.primaryButtonText}>{publishing ? "Publicando…" : "Publicar"}</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#0d0e10" },
  app: { flex: 1, backgroundColor: "#0d0e10" },
  authLoading: { flex: 1, alignItems: "center", justifyContent: "center" },
  topBar: { height: 58, paddingHorizontal: 18, flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderBottomWidth: 1, borderBottomColor: "#26272a" },
  brand: { flexDirection: "row", alignItems: "center", gap: 9 },
  brandName: { color: "#f5f2ee", fontSize: 22, fontWeight: "800", letterSpacing: -1 },
  pixelMark: { width: 29, height: 25, position: "relative" },
  pixel: { position: "absolute", backgroundColor: ACCENT },
  pixelEarLeft: { width: 6, height: 13, left: 0, top: 5 },
  pixelHead: { width: 18, height: 17, left: 5, top: 4 },
  pixelEarRight: { width: 6, height: 13, right: 0, top: 5 },
  pixelEyeLeft: { width: 3, height: 3, left: 10, top: 9, backgroundColor: "#1a1517" },
  pixelEyeRight: { width: 3, height: 3, left: 17, top: 9, backgroundColor: "#1a1517" },
  pixelMouth: { width: 4, height: 2, left: 13, top: 15, backgroundColor: "#1a1517" },
  topBarActions: { flexDirection: "row", gap: 10 },
  headerButton: { width: 38, height: 38, alignItems: "center", justifyContent: "center", borderRadius: 19, backgroundColor: "#1c1d20" },
  headerButtonText: { color: "#f5f2ee", fontSize: 19, fontWeight: "600" },
  badge: { position: "absolute", width: 7, height: 7, top: 7, right: 7, borderRadius: 4, backgroundColor: ACCENT, borderWidth: 1, borderColor: "#1c1d20" },
  content: { flex: 1 },
  contentContainer: { paddingHorizontal: 16, paddingTop: 22, paddingBottom: 28 },
  chatPage: { flexGrow: 1, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 14 },
  sectionTitle: { marginBottom: 18, gap: 5 },
  screenTitle: { color: "#f5f2ee", fontSize: 27, fontWeight: "800", letterSpacing: -0.8 },
  mutedText: { color: "#9a9ba2", fontSize: 13, lineHeight: 19 },
  pillRow: { gap: 8, paddingBottom: 14 },
  pill: { borderWidth: 1, borderColor: "#34353a", borderRadius: 18, paddingHorizontal: 14, paddingVertical: 8 },
  pillActive: { backgroundColor: ACCENT, borderColor: ACCENT },
  pillText: { color: "#c5c6ca", fontSize: 12, fontWeight: "600" },
  pillTextActive: { color: "#191416" },
  storiesRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 18 },
  storyItem: { alignItems: "center", width: 67, gap: 5 },
  storyRing: { width: 60, height: 60, borderWidth: 2, borderColor: ACCENT, borderRadius: 30, alignItems: "center", justifyContent: "center" },
  storyLabel: { color: "#bdbdc2", fontSize: 9, textAlign: "center" },
  addStory: { width: 56, height: 56, borderRadius: 28, borderWidth: 1, borderColor: "#53545a", alignItems: "center", justifyContent: "center", backgroundColor: "#1b1c1f" },
  addStoryText: { color: ACCENT, fontSize: 28, lineHeight: 32 },
  avatar: { alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "rgba(255,255,255,0.2)" },
  avatarText: { color: "#fff", fontWeight: "800", letterSpacing: 0.2 },
  postCard: { backgroundColor: "#151619", borderWidth: 1, borderColor: "#28292d", borderRadius: 17, padding: 12, marginBottom: 14, overflow: "hidden" },
  postHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  postUserInfo: { flex: 1, gap: 2 },
  postName: { color: "#f2f1ef", fontSize: 13, fontWeight: "700" },
  moreButton: { color: "#aaabb0", fontSize: 18, letterSpacing: 2, paddingHorizontal: 4 },
  postCaption: { color: "#dedde0", fontSize: 14, lineHeight: 20, marginBottom: 10 },
  scene: { width: "100%", overflow: "hidden", borderRadius: 12, justifyContent: "flex-end" },
  sceneSun: { position: "absolute", width: 18, height: 18, right: 28, top: 24, opacity: 0.95 },
  sceneHorizon: { position: "absolute", left: 0, right: 0, top: "38%", height: "28%", opacity: 0.7 },
  sceneHillBack: { position: "absolute", left: "-8%", bottom: "20%", width: "76%", height: "34%", transform: [{ skewX: "-18deg" }] },
  sceneHillFront: { position: "absolute", left: 0, right: 0, bottom: 0, height: "34%" },
  sceneBlock: { position: "absolute", width: 31, height: 31, opacity: 0.92 },
  sceneBlockOne: { left: "18%", bottom: "31%" },
  sceneBlockTwo: { left: "24%", bottom: "46%", width: 24, height: 20 },
  sceneBlockThree: { right: "20%", bottom: "31%", width: 16, height: 16 },
  sceneLabel: { alignSelf: "flex-start", margin: 11, paddingHorizontal: 8, paddingVertical: 5, borderRadius: 6, backgroundColor: "rgba(11,12,15,0.72)" },
  sceneLabelText: { color: "#f3eee7", fontSize: 9, fontWeight: "800", letterSpacing: 1.2 },
  postActions: { flexDirection: "row", alignItems: "center", paddingTop: 11, gap: 17 },
  actionButton: { flexDirection: "row", alignItems: "center", gap: 6 },
  actionIcon: { color: "#c4c4ca", fontSize: 20 },
  likedIcon: { color: "#ff7481" },
  savedIcon: { color: ACCENT },
  actionText: { color: "#c4c4ca", fontSize: 11 },
  saveButton: { marginLeft: "auto" },
  postTag: { color: "#c89aa1", fontSize: 11, marginTop: 9 },
  emptyHint: { borderRadius: 14, borderWidth: 1, borderColor: "#303136", padding: 18, marginBottom: 15 },
  emptyHintText: { color: "#a8a9af", fontSize: 13, lineHeight: 19 },
  searchBox: { minHeight: 46, paddingHorizontal: 13, borderRadius: 12, backgroundColor: "#1b1c20", borderWidth: 1, borderColor: "#303136", flexDirection: "row", alignItems: "center", gap: 9, marginBottom: 22 },
  searchIcon: { color: "#aaaab1", fontSize: 22 },
  searchInput: { flex: 1, color: "#f3f1ef", fontSize: 13, paddingVertical: 9 },
  sectionHeading: { color: "#f0eeec", fontSize: 17, fontWeight: "700", marginTop: 7, marginBottom: 12 },
  featuredCard: { borderRadius: 15, backgroundColor: "#17181b", overflow: "hidden", marginBottom: 20 },
  featuredCopy: { padding: 13 },
  featuredKicker: { color: ACCENT, fontSize: 9, letterSpacing: 1.5, fontWeight: "800", marginBottom: 5 },
  featuredTitle: { color: "#f5f2ee", fontSize: 17, fontWeight: "700" },
  exploreGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 12 },
  exploreTile: { width: "48.5%", borderRadius: 12, backgroundColor: "#17181b", padding: 7, overflow: "hidden" },
  exploreTileText: { color: "#e7e5e3", fontSize: 12, fontWeight: "600", lineHeight: 17, marginTop: 8, marginBottom: 3 },
  videoCard: { height: 365, borderRadius: 18, overflow: "hidden", marginBottom: 16, backgroundColor: "#22252a" },
  videoOverlay: { ...StyleSheet.absoluteFill, alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: "rgba(0,0,0,0.12)" },
  playCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: "rgba(12,13,16,0.72)", alignItems: "center", justifyContent: "center", marginBottom: 18 },
  playIcon: { color: "#fff", fontSize: 20, marginLeft: 3 },
  videoTitle: { color: "#fff", fontSize: 18, fontWeight: "800", textAlign: "center", textShadowColor: "#000", textShadowRadius: 5 },
  videoFooter: { position: "absolute", bottom: 12, left: 12, right: 12, padding: 10, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "rgba(13,14,16,0.68)", borderRadius: 12 },
  videoCreator: { flexDirection: "row", alignItems: "center", gap: 8 },
  videoCreatorName: { color: "#fff", fontSize: 12, fontWeight: "600" },
  videoViews: { color: "#fff", fontSize: 12 },
  communityIntro: { padding: 14, backgroundColor: "#17181b", borderRadius: 14, marginBottom: 15, gap: 12 },
  communityIntroText: { color: "#c6c5ca", fontSize: 13, lineHeight: 19 },
  smallAction: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 9, backgroundColor: ACCENT, borderRadius: 10 },
  smallActionText: { color: "#181416", fontSize: 12, fontWeight: "700" },
  communityCard: { borderRadius: 15, backgroundColor: "#17181b", overflow: "hidden", marginBottom: 13, borderWidth: 1, borderColor: "#28292d" },
  communityContent: { padding: 13 },
  communityTitleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 5 },
  communityName: { color: "#f1efed", fontSize: 16, fontWeight: "700" },
  communityMembers: { color: "#a1a1a8", fontSize: 10 },
  joinButton: { marginTop: 12, minHeight: 38, borderRadius: 10, alignItems: "center", justifyContent: "center", backgroundColor: ACCENT },
  joinedButton: { backgroundColor: "#27282c", borderWidth: 1, borderColor: "#414248" },
  joinButtonText: { color: "#191416", fontSize: 12, fontWeight: "700" },
  joinedButtonText: { color: "#dedde0" },
  profileCover: { marginHorizontal: -16, marginTop: -22, marginBottom: 49, position: "relative" },
  profileAvatarWrap: { position: "absolute", left: 18, bottom: -37, padding: 4, borderRadius: 42, backgroundColor: "#0d0e10" },
  profileSettings: { position: "absolute", right: 14, top: 13, width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(14,15,17,0.7)" },
  profileSettingsText: { color: "#fff", fontSize: 18 },
  profileInfo: { gap: 12 },
  profileNameRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  profileName: { color: "#f5f2ee", fontSize: 21, fontWeight: "800" },
  outlineButton: { borderColor: "#48494e", borderWidth: 1, borderRadius: 10, paddingHorizontal: 13, paddingVertical: 9, alignSelf: "flex-start" },
  outlineButtonText: { color: "#eee", fontSize: 11, fontWeight: "600" },
  profileBio: { color: "#dedde0", fontSize: 13, lineHeight: 19 },
  profileLink: { color: "#bfa0a4", fontSize: 11 },
  profileStats: { flexDirection: "row", gap: 28, borderBottomWidth: 1, borderTopWidth: 1, borderColor: "#2b2c30", paddingVertical: 13 },
  statNumber: { color: "#f5f2ee", fontSize: 15, fontWeight: "800", marginBottom: 2 },
  profileQuickLinks: { flexDirection: "row", gap: 10 },
  profileLinkCard: { flex: 1, padding: 12, borderRadius: 12, backgroundColor: "#17181b", gap: 4 },
  quickLinkIcon: { color: ACCENT, fontSize: 19 },
  profileLinkTitle: { color: "#f2f0ee", fontSize: 12, fontWeight: "700" },
  profileTile: { width: "48.5%", borderRadius: 12, overflow: "hidden" },
  chatScreen: { flex: 1 },
  chatHeader: { flexDirection: "row", alignItems: "center", gap: 10, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: "#2b2c30" },
  backButton: { width: 28 },
  backButtonText: { color: ACCENT, fontSize: 32, lineHeight: 34 },
  chatHeaderInfo: { gap: 2 },
  chatMessages: { flexGrow: 1, justifyContent: "flex-end", paddingVertical: 16, gap: 10 },
  messageBubbleOther: { alignSelf: "flex-start", maxWidth: "82%", padding: 12, borderRadius: 15, borderBottomLeftRadius: 4, backgroundColor: "#242529" },
  messageBubbleMine: { alignSelf: "flex-end", maxWidth: "82%", padding: 12, borderRadius: 15, borderBottomRightRadius: 4, backgroundColor: "#865c63" },
  messageText: { color: "#fff", fontSize: 13, lineHeight: 19 },
  chatComposer: { flexDirection: "row", alignItems: "center", gap: 8, paddingTop: 10, borderTopWidth: 1, borderTopColor: "#2b2c30" },
  chatInput: { flex: 1, minHeight: 42, borderRadius: 22, paddingHorizontal: 14, color: "#f5f2ee", backgroundColor: "#1b1c20", fontSize: 13 },
  sendButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: ACCENT, alignItems: "center", justifyContent: "center" },
  sendButtonText: { color: "#211719", fontSize: 20, fontWeight: "800" },
  conversationRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: "#28292d" },
  conversationCopy: { flex: 1, gap: 4 },
  conversationTime: { color: "#8d8e94", fontSize: 10 },
  notificationRow: { flexDirection: "row", alignItems: "center", gap: 11, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: "#292a2e" },
  notificationCopy: { flex: 1, gap: 3 },
  notificationText: { color: "#c9c8cd", fontSize: 12, lineHeight: 18 },
  notificationDot: { width: 7, height: 7, backgroundColor: ACCENT, borderRadius: 4 },
  studioHero: { borderRadius: 16, overflow: "hidden", marginBottom: 17 },
  studioBadge: { position: "absolute", left: 12, bottom: 12, backgroundColor: "rgba(13,14,16,0.74)", borderRadius: 7, padding: 7 },
  studioBadgeText: { color: "#f5f2ee", fontSize: 9, fontWeight: "800", letterSpacing: 1.3 },
  studioTitle: { color: "#f5f2ee", fontSize: 26, fontWeight: "800", marginBottom: 5 },
  studioLead: { color: "#ceccd0", fontSize: 14, lineHeight: 21, marginBottom: 13 },
  studioTags: { flexDirection: "row", gap: 7, marginBottom: 12 },
  primaryButton: { minHeight: 46, alignItems: "center", justifyContent: "center", borderRadius: 11, backgroundColor: ACCENT, marginTop: 16 },
  primaryButtonText: { color: "#1c1517", fontSize: 13, fontWeight: "800" },
  primaryDisabled: { opacity: 0.65 },
  settingRow: { minHeight: 70, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#28292d" },
  settingTitle: { color: "#eee", fontSize: 13, fontWeight: "600", marginBottom: 4 },
  settingValue: { color: ACCENT, fontSize: 12, fontWeight: "700" },
  toggle: { width: 46, height: 27, borderRadius: 14, backgroundColor: "#414248", padding: 3, justifyContent: "center" },
  toggleOn: { backgroundColor: "#805c62" },
  toggleKnob: { width: 21, height: 21, borderRadius: 11, backgroundColor: "#dedde0" },
  toggleKnobOn: { alignSelf: "flex-end", backgroundColor: ACCENT },
  settingsNote: { backgroundColor: "#191a1e", padding: 14, borderRadius: 12, marginTop: 20, gap: 5, marginBottom: 16 },
  settingsNoteTitle: { color: "#f2f0ee", fontSize: 13, fontWeight: "700" },
  signOutButton: { minHeight: 44, alignItems: "center", justifyContent: "center", marginTop: 8 },
  signOutText: { color: "#ff8992", fontSize: 13, fontWeight: "700" },
  bottomBar: { minHeight: 62, paddingHorizontal: 11, paddingTop: 7, paddingBottom: Platform.OS === "android" ? 6 : 8, flexDirection: "row", alignItems: "center", justifyContent: "space-around", backgroundColor: "#121316", borderTopWidth: 1, borderTopColor: "#292a2e" },
  navItem: { minWidth: 46, alignItems: "center", justifyContent: "center", gap: 1 },
  navIcon: { color: "#8f9097", fontSize: 22, lineHeight: 25 },
  navIconActive: { color: ACCENT },
  navLabel: { color: "#85868d", fontSize: 9, fontWeight: "600" },
  navLabelActive: { color: ACCENT },
  createButton: { width: 36, height: 36, borderRadius: 11, backgroundColor: ACCENT, alignItems: "center", justifyContent: "center" },
  createButtonText: { color: "#1c1517", fontSize: 25, lineHeight: 29, fontWeight: "500" },
  modalBackdrop: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.55)" },
  createSheet: { backgroundColor: "#17181b", paddingHorizontal: 18, paddingTop: 11, paddingBottom: 28, borderTopLeftRadius: 22, borderTopRightRadius: 22 },
  sheetHandle: { width: 38, height: 4, borderRadius: 2, backgroundColor: "#55565d", alignSelf: "center", marginBottom: 16 },
  sheetHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 3 },
  sheetTitle: { color: "#f5f2ee", fontSize: 19, fontWeight: "800" },
  closeButton: { color: "#c8c6cb", fontSize: 27 },
  captionInput: { minHeight: 125, maxHeight: 200, borderRadius: 12, borderWidth: 1, borderColor: "#37383d", backgroundColor: "#101114", padding: 13, color: "#f5f2ee", fontSize: 14, marginTop: 16 },
});
