import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import * as Linking from "expo-linking";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../../lib/database.types";

type Props = {
  client: SupabaseClient<Database> | null;
  authError?: string;
};

export default function AuthScreen({ client, authError }: Props) {
  const [creatingAccount, setCreatingAccount] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async () => {
    if (!client || busy) return;
    setError("");
    setMessage("");
    if (creatingAccount && displayName.trim().length < 2) {
      setError("Informe um nome com pelo menos 2 caracteres.");
      return;
    }
    if (!email.trim() || password.length < 8) {
      setError("Informe seu e-mail e uma senha com pelo menos 8 caracteres.");
      return;
    }

    setBusy(true);
    try {
      if (creatingAccount) {
        const { data, error: signUpError } = await client.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            data: { display_name: displayName.trim() },
            emailRedirectTo: Linking.createURL("auth/callback"),
          },
        });
        if (signUpError) throw signUpError;
        if (!data.session) {
          setMessage("Conta criada. Confira seu e-mail para confirmar o cadastro e depois entre.");
        }
      } else {
        const { error: signInError } = await client.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });
        if (signInError) throw signInError;
      }
      setPassword("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível concluir a autenticação.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.card}>
          <View style={styles.mark}><Text style={styles.markText}>A</Text></View>
          <Text style={styles.title}>Entre no Axolot</Text>
          <Text style={styles.subtitle}>Sua comunidade de Minecraft começa aqui.</Text>
          {!client ? (
            <View style={styles.notice}>
              <Text style={styles.noticeTitle}>Backend não configurado</Text>
              <Text style={styles.noticeText}>Copie mobile/.env.example para mobile/.env.local, informe a URL do projeto e a chave publicável do Supabase e reinicie o Expo.</Text>
            </View>
          ) : (
            <>
              {creatingAccount && (
                <TextInput
                  value={displayName}
                  onChangeText={setDisplayName}
                  placeholder="Nome de exibição"
                  placeholderTextColor="#8c8c96"
                  style={styles.input}
                  maxLength={40}
                  autoCapitalize="words"
                  returnKeyType="next"
                />
              )}
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="E-mail"
                placeholderTextColor="#8c8c96"
                style={styles.input}
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                textContentType="emailAddress"
                returnKeyType="next"
              />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Senha (mínimo 8 caracteres)"
                placeholderTextColor="#8c8c96"
                style={styles.input}
                secureTextEntry
                autoCapitalize="none"
                autoComplete={creatingAccount ? "new-password" : "current-password"}
                textContentType={creatingAccount ? "newPassword" : "password"}
                returnKeyType="done"
                onSubmitEditing={submit}
              />
              {authError ? <Text style={styles.error}>{authError}</Text> : null}
              {error ? <Text style={styles.error}>{error}</Text> : null}
              {message ? <Text style={styles.success}>{message}</Text> : null}
              <Pressable onPress={submit} disabled={busy} style={[styles.primaryButton, busy && styles.disabled]}>
                {busy ? <ActivityIndicator color="#1c1517" /> : <Text style={styles.primaryText}>{creatingAccount ? "Criar conta" : "Entrar"}</Text>}
              </Pressable>
              <Pressable onPress={() => { setCreatingAccount((value) => !value); setError(""); setMessage(""); }}>
                <Text style={styles.switchText}>{creatingAccount ? "Já tem conta? Entrar" : "Ainda não tem conta? Criar uma"}</Text>
              </Pressable>
            </>
          )}
          <Text style={styles.footnote}>Use uma senha exclusiva. O Axolot nunca pede sua senha por mensagem.</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#0d0e10" },
  keyboard: { flex: 1, justifyContent: "center", padding: 22 },
  card: { width: "100%", maxWidth: 430, alignSelf: "center", padding: 22, borderRadius: 20, borderWidth: 1, borderColor: "#292a2e", backgroundColor: "#151619" },
  mark: { width: 48, height: 48, borderRadius: 15, backgroundColor: "#e8a0a8", justifyContent: "center", alignItems: "center", marginBottom: 18 },
  markText: { color: "#201719", fontSize: 24, fontWeight: "900" },
  title: { color: "#f5f2ee", fontSize: 25, fontWeight: "800", marginBottom: 5 },
  subtitle: { color: "#a2a3aa", fontSize: 13, marginBottom: 22 },
  input: { minHeight: 48, borderRadius: 11, borderWidth: 1, borderColor: "#37383d", backgroundColor: "#101114", paddingHorizontal: 13, color: "#f5f2ee", marginBottom: 11 },
  primaryButton: { minHeight: 47, alignItems: "center", justifyContent: "center", borderRadius: 11, backgroundColor: "#e8a0a8", marginTop: 6 },
  primaryText: { color: "#1c1517", fontSize: 13, fontWeight: "800" },
  disabled: { opacity: 0.65 },
  switchText: { color: "#e8a0a8", fontSize: 12, fontWeight: "700", textAlign: "center", marginTop: 16 },
  footnote: { color: "#85868d", fontSize: 10, lineHeight: 15, marginTop: 20, textAlign: "center" },
  error: { color: "#ff8992", fontSize: 12, lineHeight: 18, marginBottom: 10 },
  success: { color: "#a9d28f", fontSize: 12, lineHeight: 18, marginBottom: 10 },
  notice: { backgroundColor: "#211f20", borderRadius: 12, padding: 14, marginBottom: 8, gap: 6 },
  noticeTitle: { color: "#f5f2ee", fontSize: 13, fontWeight: "700" },
  noticeText: { color: "#b1b1b8", fontSize: 12, lineHeight: 18 },
});
