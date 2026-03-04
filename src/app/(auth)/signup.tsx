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
import { signUp } from "@/services/auth";

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!email.trim()) e.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email.";
    if (password.length < 6)
      e.password = "Password must be at least 6 characters.";
    if (confirm !== password) e.confirm = "Passwords do not match.";
    return e;
  }

  async function handleSignUp() {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await signUp(email.trim(), password);
      router.back();
    } catch (err: any) {
      setErrors({ email: err?.message ?? "Sign up failed. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  function clearError(field: string) {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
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
              <CText size={32}>✨</CText>
            </CView>
            <CText type="title" textAlign="center" mb={Spacing.sm}>
              Create account
            </CText>
            <CText type="default" color="textSecondary" textAlign="center">
              Fill in the details below to get started
            </CText>
          </CView>

          {/* Form */}
          <CView gap={Spacing.md} mb={Spacing.lg}>
            <CInput
              label="Full name"
              placeholder="Jane Doe"
              value={name}
              onChangeText={(t) => {
                setName(t);
                clearError("name");
              }}
              autoCapitalize="words"
              autoComplete="name"
              returnKeyType="next"
              error={errors.name}
            />
            <CInput
              label="Email address"
              placeholder="name@example.com"
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                clearError("email");
              }}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              returnKeyType="next"
              error={errors.email}
            />
            <CInput
              label="Password"
              placeholder="••••••••"
              value={password}
              onChangeText={(t) => {
                setPassword(t);
                clearError("password");
              }}
              secureTextEntry
              autoComplete="new-password"
              returnKeyType="next"
              error={errors.password}
              hint="Minimum 6 characters"
            />
            <CInput
              label="Confirm password"
              placeholder="••••••••"
              value={confirm}
              onChangeText={(t) => {
                setConfirm(t);
                clearError("confirm");
              }}
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={handleSignUp}
              error={errors.confirm}
            />
          </CView>

          {/* Sign up button */}
          <CButton
            label="Create Account"
            variant="primary"
            size="lg"
            loading={loading}
            onPress={handleSignUp}
          />

          {/* Already have account */}
          <CView row justify="center" align="center" gap={6} mt={Spacing.xl}>
            <CText type="small" color="textSecondary">
              Already have an account?
            </CText>
            <Pressable onPress={() => router.replace("/(auth)/login")}>
              <CText type="small" color="primary" weight="semibold">
                Sign in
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
