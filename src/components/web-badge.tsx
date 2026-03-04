import { Image } from "expo-image";
import { version } from "expo/package.json";
import React from "react";
import { StyleSheet, useColorScheme } from "react-native";

import { CText, CView } from "@/components/core";

import { Spacing } from "@/constants/theme";

export function WebBadge() {
  const scheme = useColorScheme();

  return (
    <CView style={styles.container}>
      <CText type="code" themeColor="textSecondary" style={styles.versionText}>
        v{version}
      </CText>
      <Image
        source={
          scheme === "dark"
            ? require("@/assets/images/expo-badge-white.png")
            : require("@/assets/images/expo-badge.png")
        }
        style={styles.badgeImage}
      />
    </CView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.five,
    alignItems: "center",
    gap: Spacing.two,
  },
  versionText: {
    textAlign: "center",
  },
  badgeImage: {
    width: 123,
    aspectRatio: 123 / 24,
  },
});
