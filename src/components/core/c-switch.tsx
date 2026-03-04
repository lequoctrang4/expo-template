/**
 * CSwitch  –  custom animated toggle switch
 *
 * A fully-custom, consistently-styled alternative to RN's native Switch.
 * Thumb slides left ↔ right; track colour interpolates from backgroundSelected
 * (off) to primary (on).
 *
 * Props:
 *   value          – controlled state
 *   onValueChange  – called with the toggled value
 *   label          – optional label; stretches to fill remaining row space
 *   disabled       – mutes interaction and dims the control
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

// ─── Constants ────────────────────────────────────────────────────────────────

const TRACK_W = 52;
const TRACK_H = 30;
const THUMB_SIZE = 24;
const THUMB_MARGIN = 3; // gap between thumb and track edge
const THUMB_TRAVEL = TRACK_W - THUMB_SIZE - THUMB_MARGIN * 2; // 22 px

const DURATION = 200;

// ─── Types ────────────────────────────────────────────────────────────────────

export type CSwitchProps = {
  value: boolean;
  onValueChange?: (value: boolean) => void;
  label?: string;
  disabled?: boolean;
};

// ─── Component ────────────────────────────────────────────────────────────────

export function CSwitch({
  value,
  onValueChange,
  label,
  disabled = false,
}: CSwitchProps) {
  const { colors, borderRadius } = useTheme();

  const progress = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(value ? 1 : 0, { duration: DURATION });
  }, [value]);

  // Track background: off = backgroundSelected → on = primary
  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [colors.backgroundSelected, colors.primary],
    ),
  }));

  // Thumb slides from 0 to THUMB_TRAVEL (absolute left offset is THUMB_MARGIN)
  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * THUMB_TRAVEL }],
  }));

  return (
    <Pressable
      onPress={() => !disabled && onValueChange?.(!value)}
      style={[styles.row, disabled && styles.disabled]}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      hitSlop={8}
    >
      {/* Label fills remaining space when present */}
      {label && (
        <CText type="default" flex={1} mr={Spacing.md}>
          {label}
        </CText>
      )}

      {/* Track */}
      <Animated.View
        style={[styles.track, { borderRadius: borderRadius.full }, trackStyle]}
      >
        {/* Thumb */}
        <Animated.View
          style={[
            styles.thumb,
            { borderRadius: borderRadius.full },
            thumbStyle,
          ]}
        />
      </Animated.View>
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
  track: {
    width: TRACK_W,
    height: TRACK_H,
  },
  thumb: {
    position: "absolute",
    top: THUMB_MARGIN,
    left: THUMB_MARGIN,
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    backgroundColor: "#FFFFFF",
    // Subtle drop-shadow for depth
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 2,
    elevation: 2,
  },
});
