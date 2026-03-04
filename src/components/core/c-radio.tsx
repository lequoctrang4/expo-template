/**
 * CRadio  –  animated radio button
 *
 * Designed to be used individually or composed inside a radio group.
 * The outer ring animates its border colour; the inner dot scales in/out.
 *
 * Props:
 *   selected  – controlled state
 *   onPress   – called when the user taps
 *   label     – optional label to the right
 *   size      – "sm" | "md" | "lg"  (default "md")
 *   disabled  – mutes interaction and dims the control
 */
import React, { useEffect } from "react";
import { Pressable, StyleSheet } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { CText } from "./c-text";

// ─── Types ────────────────────────────────────────────────────────────────────

export type CRadioSize = "sm" | "md" | "lg";

const SIZE_MAP: Record<CRadioSize, { outer: number; inner: number }> = {
  sm: { outer: 16, inner: 7 },
  md: { outer: 20, inner: 9 },
  lg: { outer: 24, inner: 11 },
};

const DURATION = 160;

export type CRadioProps = {
  selected: boolean;
  onPress?: () => void;
  label?: string;
  size?: CRadioSize;
  disabled?: boolean;
};

// ─── Component ────────────────────────────────────────────────────────────────

export function CRadio({
  selected,
  onPress,
  label,
  size = "md",
  disabled = false,
}: CRadioProps) {
  const { colors } = useTheme();

  const progress = useSharedValue(selected ? 1 : 0);
  const { outer, inner } = SIZE_MAP[size];

  useEffect(() => {
    progress.value = withTiming(selected ? 1 : 0, { duration: DURATION });
  }, [selected]);

  // Outer ring border colour animates border → primary
  const ringStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      progress.value,
      [0, 1],
      [colors.border, colors.primary],
    ),
  }));

  // Inner dot scales + fades in
  const dotStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scale: progress.value }],
    backgroundColor: colors.primary,
  }));

  return (
    <Pressable
      onPress={() => !disabled && onPress?.()}
      style={[styles.row, disabled && styles.disabled]}
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      hitSlop={8}
    >
      {/* Outer ring */}
      <Animated.View
        style={[
          styles.ring,
          { width: outer, height: outer, borderRadius: outer / 2 },
          ringStyle,
        ]}
      >
        {/* Inner dot */}
        <Animated.View
          style={[
            styles.dot,
            { width: inner, height: inner, borderRadius: inner / 2 },
            dotStyle,
          ]}
        />
      </Animated.View>

      {/* Label */}
      {label && (
        <CText
          type="default"
          ml={Spacing.sm}
          style={{ color: disabled ? colors.textDisabled : colors.text }}
        >
          {label}
        </CText>
      )}
    </Pressable>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  disabled: {
    opacity: 0.45,
  },
  ring: {
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {},
});
