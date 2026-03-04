import React from "react";
import { ScrollView, type ScrollViewProps, StyleSheet } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { SafeEdge } from "./c-view";

export type CScrollViewProps = ScrollViewProps & {
  /**
   * Apply safe-area insets as padding on the specified edges.
   * Padding is added to `contentContainerStyle` so the scroll content
   * respects the device's safe areas.
   *
   * @example
   * <CScrollView insets="top" />
   * <CScrollView insets={["top", "bottom"]} />
   */
  insets?: SafeEdge | SafeEdge[];
  /**
   * Minimum padding applied on an edge when the device reports 0 for that
   * edge (e.g. flat-screen devices, landscape without a home indicator).
   * Defaults to 16.
   */
  insetFallback?: number;
  /**
   * When true (default) the scroll view automatically adjusts its content
   * when the software keyboard appears, using react-native-keyboard-controller.
   * Set to false to use a plain RN ScrollView instead.
   */
  keyboardAware?: boolean;
};

export function CScrollView({
  insets,
  insetFallback = 16,
  keyboardAware = true,
  contentContainerStyle,
  children,
  ...rest
}: CScrollViewProps) {
  const safeArea = useSafeAreaInsets();

  // Normalise insets prop → Set<SafeEdge>
  const edges = new Set<SafeEdge>(
    insets === undefined ? [] : Array.isArray(insets) ? insets : [insets],
  );

  // Resolve safe inset – use fallback when device reports 0
  const resolve = (raw: number) => (raw === 0 ? insetFallback : raw);

  // Build contentContainer inset padding only for the requested edges
  const insetPadding =
    edges.size > 0
      ? StyleSheet.flatten([
          edges.has("top") ? { paddingTop: resolve(safeArea.top) } : undefined,
          edges.has("bottom")
            ? { paddingBottom: resolve(safeArea.bottom) }
            : undefined,
          edges.has("left")
            ? { paddingLeft: resolve(safeArea.left) }
            : undefined,
          edges.has("right")
            ? { paddingRight: resolve(safeArea.right) }
            : undefined,
        ])
      : undefined;

  const mergedContentStyle = StyleSheet.flatten([
    insetPadding,
    contentContainerStyle,
  ]);

  const scrollProps: ScrollViewProps = {
    contentContainerStyle: mergedContentStyle,
    ...rest,
  };

  if (keyboardAware) {
    return (
      <KeyboardAwareScrollView {...scrollProps}>
        {children}
      </KeyboardAwareScrollView>
    );
  }

  return <ScrollView {...scrollProps}>{children}</ScrollView>;
}
