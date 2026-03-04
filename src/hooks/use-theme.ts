/**
 * useTheme
 *
 * Returns the full typed Theme object for the current device colour scheme.
 * Reads the resolved scheme from ThemePreferenceContext so that all consumers
 * update in the same React render pass as the preference change, eliminating
 * the staggered-update delay caused by waiting for the native Appearance
 * listener to fire.
 *
 * Usage:
 *   const { colors, spacing, borderRadius, shadow, typography, fontSize } = useTheme();
 *   const { colors, scheme } = useTheme();   // scheme === 'light' | 'dark'
 */

import { useMemo } from "react";

import { buildTheme, type Theme } from "@/constants/theme";
import { useThemePreference } from "@/context/theme-preference";

export function useTheme(): Theme {
  const { scheme } = useThemePreference();
  return useMemo(() => buildTheme(scheme), [scheme]);
}

/** Convenience alias that returns only the colour tokens */
export function useColors() {
  return useTheme().colors;
}
