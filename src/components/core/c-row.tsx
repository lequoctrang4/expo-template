/**
 * CRow  –  list / settings row
 *
 * Layout:  [ leftIcon ]  [ title + subtitle ]  [ trailing ]  [ chevron? ]
 */
import React from "react";
import { Pressable, type PressableProps, StyleSheet, View } from "react-native";

import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { CText } from "./c-text";
import { CView } from "./c-view";

export type CRowProps = Omit<PressableProps, "style"> & {
  title: string;
  subtitle?: string;
  leftIcon?: React.ReactNode;
  trailing?: React.ReactNode;
  showChevron?: boolean;
  /** Draw a bottom divider. Default true */
  divider?: boolean;
};

export function CRow({
  title,
  subtitle,
  leftIcon,
  trailing,
  showChevron = false,
  divider = true,
  onPress,
  disabled,
  ...rest
}: CRowProps) {
  const { colors, borderRadius } = useTheme();

  const content = (
    <CView
      style={[
        styles.row,
        divider && {
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: colors.border,
        },
        disabled && { opacity: 0.45 },
      ]}
    >
      {leftIcon && (
        <View
          style={[
            styles.iconWrap,
            {
              backgroundColor: colors.backgroundElement,
              borderRadius: borderRadius.md,
            },
          ]}
        >
          {leftIcon}
        </View>
      )}

      <View style={styles.labelGroup}>
        <CText type="default">{title}</CText>
        {subtitle && (
          <CText type="caption" themeColor="textSecondary">
            {subtitle}
          </CText>
        )}
      </View>

      {trailing && <View style={styles.trailing}>{trailing}</View>}

      {showChevron && (
        <CText style={[styles.chevron, { color: colors.textSecondary }]}>
          ›
        </CText>
      )}
    </CView>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={({ pressed }) => pressed && { opacity: 0.6 }}
        {...rest}
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    gap: Spacing.md,
  },
  iconWrap: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  labelGroup: {
    flex: 1,
    gap: 2,
  },
  trailing: {
    marginLeft: "auto",
  },
  chevron: {
    fontSize: 20,
    lineHeight: 22,
    marginLeft: Spacing.xs,
  },
});
