/**
 * CAvatar  –  circular avatar with image or initials fallback
 */
import { Image, type ImageSource } from "expo-image";
import React from "react";
import { StyleSheet, View, type ViewProps } from "react-native";

import { FontWeight } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { CText } from "./c-text";

export type CAvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_MAP: Record<CAvatarSize, number> = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 56,
  xl: 72,
};

export type CAvatarProps = ViewProps & {
  /** Remote or local image source */
  source?: ImageSource;
  /** Display initials when no image is available */
  initials?: string;
  size?: CAvatarSize;
};

export function CAvatar({
  source,
  initials,
  size = "md",
  style,
  ...rest
}: CAvatarProps) {
  const { colors, borderRadius } = useTheme();
  const diameter = SIZE_MAP[size];
  const fontSize = Math.round(diameter * 0.36);

  return (
    <View
      style={[
        styles.container,
        {
          width: diameter,
          height: diameter,
          borderRadius: borderRadius.full,
          backgroundColor: colors.primarySubtle,
        },
        style,
      ]}
      {...rest}
    >
      {source ? (
        <Image
          source={source}
          style={{
            width: diameter,
            height: diameter,
            borderRadius: borderRadius.full,
          }}
          contentFit="cover"
        />
      ) : (
        <CText
          style={[
            styles.initials,
            {
              fontSize,
              color: colors.primary,
              fontWeight: FontWeight.semibold,
            },
          ]}
        >
          {initials ?? "?"}
        </CText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    textAlign: "center",
  },
});
