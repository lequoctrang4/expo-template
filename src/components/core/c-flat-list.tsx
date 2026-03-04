import React from "react";
import { FlatList, type FlatListProps, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { SafeEdge } from "./c-view";

export type CFlatListProps<T = unknown> = FlatListProps<T> & {
  /**
   * Apply safe-area insets as padding on the specified edges.
   * Padding is added to `contentContainerStyle` so the list content
   * respects the device's safe areas.
   *
   * @example
   * <CFlatList insets="bottom" data={items} renderItem={...} />
   * <CFlatList insets={["top", "bottom"]} data={items} renderItem={...} />
   */
  insets?: SafeEdge | SafeEdge[];
  /**
   * Minimum padding applied on an edge when the device reports 0 for that
   * edge (e.g. flat-screen devices, landscape without a home indicator).
   * Defaults to 16.
   */
  insetFallback?: number;
};

export function CFlatList<T = unknown>({
  insets,
  insetFallback = 16,
  contentContainerStyle,
  ...rest
}: CFlatListProps<T>) {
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

  return <FlatList<T> contentContainerStyle={mergedContentStyle} {...rest} />;
}
