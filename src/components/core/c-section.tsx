/**
 * CSection  –  labelled content group
 *
 * Variants:
 *   "default"   – subtle uppercase label in textSecondary (settings-style)
 *   "prominent" – primary coloured label with a hairline bottom border (ui-kit-style)
 */
import React from "react";
import { StyleSheet } from "react-native";

import { FontSize, LetterSpacing, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { CText } from "./c-text";
import { CView } from "./c-view";

export type CSectionVariant = "default" | "prominent";

export type CSectionProps = {
  title: string;
  /** Optional subtitle shown below the title (visible in both variants) */
  subtitle?: string;
  /**
   * "default"   – textSecondary label, suits settings-style screens
   * "prominent" – primary label + hairline divider, suits showcase screens
   * @default "default"
   */
  variant?: CSectionVariant;
  /** Bottom margin. Defaults to Spacing.lg for "default", Spacing.xl for "prominent" */
  mb?: number;
  children: React.ReactNode;
};

export function CSection({
  title,
  subtitle,
  variant = "default",
  mb,
  children,
}: CSectionProps) {
  const { colors } = useTheme();
  const bottomMargin =
    mb ?? (variant === "prominent" ? Spacing.xl : Spacing.lg);

  if (variant === "prominent") {
    return (
      <CView mb={bottomMargin}>
        {/* Header row with hairline divider */}
        <CView
          row
          align="center"
          mb={Spacing.md}
          pb={Spacing.sm}
          style={{
            borderBottomWidth: StyleSheet.hairlineWidth,
            borderBottomColor: colors.border,
          }}
        >
          <CView flex={1}>
            <CText
              size={FontSize.xs}
              weight="semibold"
              color="primary"
              tracking={LetterSpacing.widest}
              style={{ textTransform: "uppercase" }}
            >
              {title}
            </CText>
            {subtitle && (
              <CText type="caption" color="textSecondary" mt={2}>
                {subtitle}
              </CText>
            )}
          </CView>
        </CView>
        {children}
      </CView>
    );
  }

  // "default" variant
  return (
    <CView mb={bottomMargin}>
      <CText
        type="label"
        themeColor="textSecondary"
        style={styles.defaultTitle}
      >
        {title.toUpperCase()}
      </CText>
      {subtitle && (
        <CText
          type="caption"
          themeColor="textSecondary"
          style={styles.subtitle}
        >
          {subtitle}
        </CText>
      )}
      {children}
    </CView>
  );
}

const styles = StyleSheet.create({
  defaultTitle: {
    marginBottom: Spacing.sm,
    marginLeft: Spacing[1],
  },
  subtitle: {
    marginBottom: Spacing.sm,
    marginLeft: Spacing[1],
  },
});
