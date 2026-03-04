/**
 * CSkeleton  –  animated loading placeholder
 *
 * Pulses opacity between 1 and 0.35 to indicate content is loading.
 * Three shape variants cover the most common use-cases:
 *   "box"    – generic rounded rectangle (default)
 *   "text"   – one or more text-line stubs, last line shorter (65 %)
 *   "circle" – circular avatar / icon placeholder
 *
 * Props:
 *   variant  – "box" | "text" | "circle"
 *   width    – number or "%" string; defaults to "100%"
 *   height   – px height of each slab (default 16)
 *   rounded  – border-radius token key (overrides per-variant default)
 *   lines    – number of text lines to render (variant="text" only)
 *   gap      – vertical gap between text lines
 *   style    – extra ViewStyle merged onto the outermost element
 */
import React, { useEffect } from "react";
import { View, type ViewStyle } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { BorderRadius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

// ─── Types ────────────────────────────────────────────────────────────────────

export type CSkeletonVariant = "box" | "text" | "circle";

export type CSkeletonProps = {
  variant?: CSkeletonVariant;
  width?: number | `${number}%`;
  height?: number;
  /** Border-radius token key. Defaults: "md" for box, "sm" for text, ignored for circle */
  rounded?: keyof typeof BorderRadius;
  /** Number of text-line stubs (variant="text" only, default 3) */
  lines?: number;
  /** Gap between text lines in px (variant="text" only, default Spacing.sm) */
  gap?: number;
  style?: ViewStyle;
};

// ─── Component ────────────────────────────────────────────────────────────────

export function CSkeleton({
  variant = "box",
  width,
  height = 16,
  rounded,
  lines = 3,
  gap = Spacing.sm,
  style,
}: CSkeletonProps) {
  const { colors, borderRadius } = useTheme();

  // Breathing pulse: 1 → 0.35 → 1, repeating
  const opacity = useSharedValue(1);
  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.35, { duration: 750, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, []);

  const animStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  const bg = colors.backgroundSelected;

  // ── Circle ─────────────────────────────────────────────────────────────────
  if (variant === "circle") {
    const size = typeof width === "number" ? width : height;
    return (
      <Animated.View
        style={[
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: bg,
          },
          animStyle,
          style,
        ]}
      />
    );
  }

  // ── Text lines ─────────────────────────────────────────────────────────────
  if (variant === "text") {
    const radius = borderRadius[rounded ?? "sm"];
    return (
      <View style={[{ gap }, style]}>
        {Array.from({ length: lines }).map((_, i) => {
          // Last line is shorter to mimic realistic text reflow
          const lineWidth =
            i === lines - 1 && lines > 1 ? "65%" : (width ?? "100%");
          return (
            <Animated.View
              key={i}
              style={[
                {
                  height,
                  width: lineWidth,
                  borderRadius: radius,
                  backgroundColor: bg,
                },
                animStyle,
              ]}
            />
          );
        })}
      </View>
    );
  }

  // ── Box (default) ──────────────────────────────────────────────────────────
  return (
    <Animated.View
      style={[
        {
          width: width ?? "100%",
          height,
          borderRadius: borderRadius[rounded ?? "md"],
          backgroundColor: bg,
        },
        animStyle,
        style,
      ]}
    />
  );
}
