import React, { type ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { CText, CView } from "@/components/core";

import { Spacing } from "@/constants/theme";

type HintRowProps = {
  title?: string;
  hint?: ReactNode;
};

export function HintRow({
  title = "Try editing",
  hint = "app/index.tsx",
}: HintRowProps) {
  return (
    <View style={styles.stepRow}>
      <CText type="small">{title}</CText>
      <CView type="backgroundSelected" style={styles.codeSnippet}>
        <CText themeColor="textSecondary">{hint}</CText>
      </CView>
    </View>
  );
}

const styles = StyleSheet.create({
  stepRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  codeSnippet: {
    borderRadius: Spacing.two,
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two,
  },
});
