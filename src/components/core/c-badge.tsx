/**
 * CBadge  –  small status / count badge
 *
 * Variants:  default | primary | success | warning | error | outline
 */
import React from "react";
import { StyleSheet, View, type ViewProps } from "react-native";

import { BorderRadius, FontSize, FontWeight, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { CText } from "./c-text";

export type CBadgeVariant =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "error"
  | "outline";

export type CBadgeProps = ViewProps & {
  label: string;
  variant?: CBadgeVariant;
  dot?: boolean;
};

export function CBadge({
  label,
  variant = "default",
  dot = false,
  style,
  ...rest
}: CBadgeProps) {
  const { colors, borderRadius } = useTheme();

  const bgMap: Record<CBadgeVariant, string> = {
    default: colors.backgroundElement,
    primary: colors.primarySubtle,
    success: `${colors.success}22`,
    warning: `${colors.warning}22`,
    error: `${colors.error}22`,
    outline: "transparent",
  };

  const textColorMap: Record<CBadgeVariant, string> = {
    default: colors.textSecondary,
    primary: colors.primary,
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    outline: colors.text,
  };

  const borderColorMap: Record<CBadgeVariant, string | undefined> = {
    default: undefined,
    primary: undefined,
    success: undefined,
    warning: undefined,
    error: undefined,
    outline: colors.border,
  };

  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: bgMap[variant],
          borderRadius: borderRadius.full,
          borderWidth: borderColorMap[variant] ? 1 : 0,
          borderColor: borderColorMap[variant],
        },
        style,
      ]}
      {...rest}
    >
      {dot && (
        <View
          style={[styles.dot, { backgroundColor: textColorMap[variant] }]}
        />
      )}
      <CText style={[styles.text, { color: textColorMap[variant] }]}>
        {label}
      </CText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignSelf: "flex-start",
    alignItems: "center",
    gap: 4,
    paddingVertical: Spacing[0.5],
    paddingHorizontal: Spacing[2],
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: BorderRadius.full,
  },
  text: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
  },
});
