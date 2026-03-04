/**
 * ThemePreferenceContext
 *
 * Stores the user's chosen theme preference: 'light' | 'dark' | 'system'.
 * Calling setPreference() immediately applies the change via
 * Appearance.setColorScheme() so every hook that reads useColorScheme()
 * (including useTheme) picks it up with no extra wiring required.
 * The preference is persisted to AsyncStorage and restored on boot.
 */

import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Appearance, useColorScheme } from "react-native";

import { type ColorScheme } from "@/constants/theme";

export type ThemePreference = "light" | "dark" | "system";

const STORAGE_KEY = "@theme_preference";

interface ThemePreferenceContextValue {
  /** What the user explicitly chose */
  preference: ThemePreference;
  /** Change & persist the preference */
  setPreference: (p: ThemePreference) => void;
  /** The resolved scheme actually in use right now */
  scheme: ColorScheme;
}

const ThemePreferenceContext = createContext<ThemePreferenceContextValue>({
  preference: "system",
  setPreference: () => {},
  scheme: "light",
});

export function ThemePreferenceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const deviceScheme = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>("system");

  // Resolve the actual scheme in use
  const scheme: ColorScheme =
    preference === "system"
      ? deviceScheme === "dark"
        ? "dark"
        : "light"
      : preference;

  // Load persisted preference on mount
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored === "light" || stored === "dark" || stored === "system") {
        applyPreference(stored);
      }
    });
  }, []);

  const applyPreference = useCallback((p: ThemePreference) => {
    setPreferenceState(p);
    // null resets the scheme back to the OS default (system); cast needed due to strict RN types
    Appearance.setColorScheme((p === "system" ? null : p) as "light" | "dark");
    AsyncStorage.setItem(STORAGE_KEY, p);
  }, []);

  return (
    <ThemePreferenceContext.Provider
      value={{ preference, setPreference: applyPreference, scheme }}
    >
      {children}
    </ThemePreferenceContext.Provider>
  );
}

export function useThemePreference() {
  return useContext(ThemePreferenceContext);
}
