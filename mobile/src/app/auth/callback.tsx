import { useEffect, useState } from "react";
import { ActivityIndicator, SafeAreaView, StyleSheet, Text } from "react-native";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { supabase } from "../../../lib/supabase";

export default function AuthCallbackRoute() {
  const router = useRouter();
  const url = Linking.useURL();
  const [error, setError] = useState("");
  const code = url ? new URL(url).searchParams.get("code") : null;
  const hasInvalidLink = Boolean(url && supabase && !code);

  useEffect(() => {
    if (!supabase || !code) return;
    supabase.auth.exchangeCodeForSession(code).then(({ error: exchangeError }) => {
      if (exchangeError) {
        setError("Não foi possível confirmar o e-mail. Peça um novo link de confirmação.");
        return;
      }
      router.replace({ pathname: "/[screen]", params: { screen: "home" } });
    });
  }, [router, code]);

  return (
    <SafeAreaView style={styles.container}>
      {error || (hasInvalidLink ? "O link de confirmação é inválido ou expirou." : "") ? (
        <Text style={styles.text}>{error || "O link de confirmação é inválido ou expirou."}</Text>
      ) : (
        <><ActivityIndicator color="#e8a0a8" /><Text style={styles.text}>Confirmando seu e-mail…</Text></>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d0e10", alignItems: "center", justifyContent: "center", gap: 12, padding: 24 },
  text: { color: "#f5f2ee", textAlign: "center", fontSize: 14 },
});
