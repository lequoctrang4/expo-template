import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import * as Notifications from "expo-notifications";
import { Stack } from "expo-router";
import React, { useEffect, useRef } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { CToast, cToastRef } from "@/components/core";
import {
  ThemePreferenceProvider,
  useThemePreference,
} from "@/context/theme-preference";
import { subscribeToAuthState } from "@/services/auth";
import {
  addForegroundListener,
  addResponseListener,
  initNotifications,
} from "@/services/notifications";
import { initRemoteConfig } from "@/services/remote-config";

function AppShell() {
  const { scheme } = useThemePreference();
  const notificationListener = useRef<Notifications.EventSubscription>(null);
  const responseListener = useRef<Notifications.EventSubscription>(null);

  useEffect(() => {
    initRemoteConfig().catch(console.error);

    const unsubscribeAuth = subscribeToAuthState((user) => {
      if (user) console.log("[Auth] Signed in as", user.email);
      else console.log("[Auth] Signed out");
    });

    initNotifications().then((token) => {
      if (token) console.log("[Notifications] Token ready:", token);
    });

    notificationListener.current = addForegroundListener((n) =>
      console.log("[Notifications] Foreground:", n),
    );
    responseListener.current = addResponseListener((r) =>
      console.log("[Notifications] Tapped:", r),
    );

    return () => {
      unsubscribeAuth();
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);

  return (
    <ThemeProvider value={scheme === "dark" ? DarkTheme : DefaultTheme}>
      <BottomSheetModalProvider>
        <AnimatedSplashOverlay />
        <Stack screenOptions={{ headerShown: false }} />
        <CToast ref={cToastRef} />
      </BottomSheetModalProvider>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <ThemePreferenceProvider>
          <AppShell />
        </ThemePreferenceProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}
