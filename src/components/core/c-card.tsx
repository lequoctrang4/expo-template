/**
 * CCard  –  elevated rounded surface
 *
 * Props mirror CView plus shadow and padding shortcuts.
 */
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

import { Spacing, type ShadowScale } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { CView, type CViewProps } from "./c-view";

export type CCardProps = CViewProps & {
  shadow?: ShadowScale;
  /** If provided the card is pressable */
  onPress?: () => void;
  /** Horizontal + vertical padding shortcut */
  padding?: number;
};

export function CCard({
  shadow = "sm",
  onPress,
  padding = Spacing.md,
  style,
  children,
  ...rest
}: CCardProps) {
  const { shadow: shadows, borderRadius } = useTheme();
  const shadowStyle = shadows[shadow];

  const content = (
    <CView
      border={1}
      borderColor="border"
      style={[
        styles.base,
        { borderRadius: borderRadius.xl, padding },
        shadowStyle,
        style,
      ]}
      {...rest}
    >
      {children}
    </CView>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  base: {
    overflow: "hidden",
  },
});
