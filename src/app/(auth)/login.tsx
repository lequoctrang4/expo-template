import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CButton, CInput, CText, CView } from "@/components/core";
import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { signIn } from "@/services/auth";

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSignIn() {
    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await signIn(email.trim(), password);
      router.back();
    } catch (e: any) {
      setError(e?.message ?? "Sign in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingTop: insets.top + Spacing.xl,
            paddingBottom: insets.bottom + Spacing.xl,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Close / back */}
        <Pressable
          onPress={() => router.back()}
          style={[styles.closeBtn, { top: insets.top + Spacing.md }]}
          hitSlop={12}
        >
          <CText size={FontSize.lg} color="textSecondary">
            ✕
          </CText>
        </Pressable>

        <CView style={styles.container}>
          {/* Header */}
          <CView mb={Spacing["2xl"]} align="center">
            <CView
              w={72}
              h={72}
              bg="primarySubtle"
              rounded="2xl"
              align="center"
              justify="center"
              mb={Spacing.lg}
            >
              <CText size={32}>🔐</CText>
            </CView>
            <CText type="title" textAlign="center" mb={Spacing.sm}>
              Welcome back
            </CText>
            <CText type="default" color="textSecondary" textAlign="center">
              Sign in to your account to continue
            </CText>
          </CView>

          {/* Form */}
          <CView gap={Spacing.md} mb={Spacing.lg}>
            <CInput
              label="Email address"
              placeholder="name@example.com"
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                setError(null);
              }}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              returnKeyType="next"
            />
            <CInput
              label="Password"
              placeholder="••••••••"
              value={password}
              onChangeText={(t) => {
                setPassword(t);
                setError(null);
              }}
              secureTextEntry
              autoComplete="current-password"
              returnKeyType="done"
              onSubmitEditing={handleSignIn}
              error={error ?? undefined}
            />
          </CView>

          {/* Sign in button */}
          <CButton
            label="Sign In"
            variant="primary"
            size="lg"
            loading={loading}
            onPress={handleSignIn}
          />

          {/* Divider */}
          <CView row align="center" gap={Spacing.md} my={Spacing.xl}>
            <CView flex={1} h={1} bg="border" rounded="full" />
            <CText type="caption" color="textSecondary">
              OR
            </CText>
            <CView flex={1} h={1} bg="border" rounded="full" />
          </CView>

          {/* Go to sign up */}
          <CView row justify="center" align="center" gap={6}>
            <CText type="small" color="textSecondary">
              Don't have an account?
            </CText>
            <Pressable onPress={() => router.replace("/(auth)/signup")}>
              <CText type="small" color="primary" weight="semibold">
                Create one
              </CText>
            </Pressable>
          </CView>
        </CView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flexGrow: 1 },
  closeBtn: {
    position: "absolute",
    right: Spacing.lg,
    zIndex: 10,
    padding: Spacing.sm,
  },
  container: {
    paddingHorizontal: Spacing.xl,
    maxWidth: 420,
    width: "100%",
    alignSelf: "center",
  },
});
