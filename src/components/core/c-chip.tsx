/**
 * CChip  –  selectable or static tag / pill
 */
import React from "react";
import { Pressable, type PressableProps, StyleSheet, View } from "react-native";

import { FontWeight, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { CText } from "./c-text";

export type CChipProps = Omit<PressableProps, "style"> & {
  label: string;
  selected?: boolean;
  onClose?: () => void;
  leftIcon?: React.ReactNode;
};

export function CChip({
  label,
  selected = false,
  onClose,
  leftIcon,
  onPress,
  ...rest
}: CChipProps) {
  const { colors, borderRadius } = useTheme();

  const bg = selected ? colors.primary : colors.backgroundElement;
  const textColor = selected ? colors.textInverse : colors.text;
  const borderColor = selected ? colors.primary : colors.border;

  const inner = (
    <View
      style={[
        styles.inner,
        { backgroundColor: bg, borderColor, borderRadius: borderRadius.full },
      ]}
    >
      {leftIcon && <View style={styles.icon}>{leftIcon}</View>}
      <CText
        style={[
          styles.label,
          { color: textColor, fontWeight: FontWeight.medium },
        ]}
      >
        {label}
      </CText>
      {onClose && (
        <Pressable onPress={onClose} hitSlop={8} style={styles.closeBtn}>
          <CText style={[styles.closeIcon, { color: textColor }]}>✕</CText>
        </Pressable>
      )}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => pressed && { opacity: 0.7 }}
        {...rest}
      >
        {inner}
      </Pressable>
    );
  }

  return inner;
}

const styles = StyleSheet.create({
  inner: {
    flexDirection: "row",
    alignSelf: "flex-start",
    alignItems: "center",
    gap: Spacing[1],
    paddingVertical: Spacing[1.5],
    paddingHorizontal: Spacing[3],
    borderWidth: 1,
  },
  icon: { justifyContent: "center" as const, alignItems: "center" as const },
  label: { fontSize: 13 },
  closeBtn: { marginLeft: 2 },
  closeIcon: { fontSize: 10 },
});
