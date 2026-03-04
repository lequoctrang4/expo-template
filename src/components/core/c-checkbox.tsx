/**
 * CCheckbox  –  animated accessible checkbox
 *
 * Props:
 *   checked      – controlled state
 *   onChange     – called with the toggled value
 *   label        – optional label to the right
 *   indeterminate– renders a dash instead of a tick (overrides checked visually)
 *   size         – "sm" | "md" | "lg"  (default "md")
 *   disabled     – mutes interaction and dims the control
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

export type CCheckboxSize = "sm" | "md" | "lg";

const SIZE_MAP: Record<CCheckboxSize, number> = { sm: 16, md: 20, lg: 24 };

const DURATION = 160;

export type CCheckboxProps = {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  /** Shows a dash mark instead of a tick; box is filled like checked */
  indeterminate?: boolean;
  size?: CCheckboxSize;
  disabled?: boolean;
};

// ─── Component ────────────────────────────────────────────────────────────────

export function CCheckbox({
  checked,
  onChange,
  label,
  indeterminate = false,
  size = "md",
  disabled = false,
}: CCheckboxProps) {
  const { colors, borderRadius } = useTheme();

  // progress: 0 = unchecked, 1 = checked / indeterminate
  const progress = useSharedValue(checked || indeterminate ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(checked || indeterminate ? 1 : 0, {
      duration: DURATION,
    });
  }, [checked, indeterminate]);

  const boxSize = SIZE_MAP[size];

  // Animated box: background + border colour
  const boxStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [colors.backgroundElement, colors.primary],
    ),
    borderColor: interpolateColor(
      progress.value,
      [0, 1],
      [colors.border, colors.primary],
    ),
  }));

  // Animated mark: fade + scale in
  const markStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scale: 0.55 + 0.45 * progress.value }],
  }));

  return (
    <Pressable
      onPress={() => !disabled && onChange?.(!checked)}
      style={[styles.row, disabled && styles.disabled]}
      accessibilityRole="checkbox"
      accessibilityState={{
        checked: indeterminate ? "mixed" : checked,
        disabled,
      }}
      hitSlop={8}
    >
      {/* Box */}
      <Animated.View
        style={[
          styles.box,
          { width: boxSize, height: boxSize, borderRadius: borderRadius.sm },
          boxStyle,
        ]}
      >
        <Animated.Text
          style={[
            styles.mark,
            { fontSize: boxSize * 0.65, color: colors.textInverse },
            markStyle,
          ]}
        >
          {indeterminate ? "–" : "✓"}
        </Animated.Text>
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
  box: {
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  mark: {
    fontWeight: "700",
    textAlign: "center",
  },
});
