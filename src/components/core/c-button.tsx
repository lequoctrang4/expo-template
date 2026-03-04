/**
 * CButton  –  themed pressable button
 *
 * Variants:  primary | secondary | ghost | danger
 * Sizes:     sm | md | lg
 */
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  type TouchableOpacityProps,
  View,
} from "react-native";

import { FontWeight, Spacing, Typography } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { CText } from "./c-text";

export type CButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type CButtonSize = "sm" | "md" | "lg";

export type CButtonProps = TouchableOpacityProps & {
  label: string;
  variant?: CButtonVariant;
  size?: CButtonSize;
  loading?: boolean;
  disabled?: boolean;
  /** Icon rendered to the left of the label */
  leftIcon?: React.ReactNode;
  /** Icon rendered to the right of the label */
  rightIcon?: React.ReactNode;
  /** Override the label TextStyle */
  labelStyle?: import("react-native").TextStyle;
};

const HEIGHT: Record<CButtonSize, number> = { sm: 32, md: 42, lg: 52 };
const H_PAD: Record<CButtonSize, number> = {
  sm: Spacing.md,
  md: Spacing.lg,
  lg: Spacing.xl,
};

export function CButton({
  label,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  style,
  labelStyle,
  ...rest
}: CButtonProps) {
  const { colors, borderRadius } = useTheme();
  const isDisabled = disabled || loading;

  const bgMap: Record<CButtonVariant, string> = {
    primary: colors.primary,
    secondary: colors.backgroundElement,
    ghost: "transparent",
    danger: colors.error,
  };

  const textColorMap: Record<CButtonVariant, string> = {
    primary: colors.textInverse,
    secondary: colors.text,
    ghost: colors.primary,
    danger: colors.textInverse,
  };

  const borderMap: Record<CButtonVariant, string | undefined> = {
    primary: undefined,
    secondary: colors.border,
    ghost: colors.primary,
    danger: undefined,
  };

  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.8}
      disabled={isDisabled}
      style={[
        styles.base,
        {
          height: HEIGHT[size],
          paddingHorizontal: H_PAD[size],
          backgroundColor: bgMap[variant],
          borderRadius: borderRadius.lg,
          borderWidth: borderMap[variant] ? 1 : 0,
          borderColor: borderMap[variant],
          opacity: isDisabled ? 0.45 : 1,
        },
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={textColorMap[variant]} size="small" />
      ) : (
        <View style={styles.inner}>
          {leftIcon}
          <CText
            style={[
              size === "sm"
                ? styles.labelSm
                : size === "lg"
                  ? styles.labelLg
                  : styles.labelMd,
              { color: textColorMap[variant] },
              labelStyle,
            ]}
          >
            {label}
          </CText>
          {rightIcon}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: "flex-start",
    alignItems: "center",
    justifyContent: "center",
  },
  inner: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  labelSm: { ...Typography.bodySm, fontWeight: FontWeight.semibold },
  labelMd: { ...Typography.body, fontWeight: FontWeight.semibold },
  labelLg: { ...Typography.bodyLg, fontWeight: FontWeight.semibold },
});
