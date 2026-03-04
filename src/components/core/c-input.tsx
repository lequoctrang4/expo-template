/**
 * CInput  –  themed single-line and multiline text input
 */
import React, { forwardRef } from "react";
import { StyleSheet, TextInput, type TextInputProps, View } from "react-native";

import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { CText } from "./c-text";

export type CInputProps = TextInputProps & {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

export const CInput = forwardRef<TextInput, CInputProps>(function CInput(
  { label, hint, error, leftIcon, rightIcon, style, ...rest },
  ref,
) {
  const { colors, borderRadius, fontSize } = useTheme();

  const borderColor = error ? colors.error : colors.border;

  return (
    <View style={styles.wrapper}>
      {label && (
        <CText type="label" style={styles.label}>
          {label}
        </CText>
      )}

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.backgroundElement,
            borderColor,
            borderRadius: borderRadius.lg,
          },
        ]}
      >
        {leftIcon && <View style={styles.icon}>{leftIcon}</View>}

        <TextInput
          ref={ref}
          placeholderTextColor={colors.textDisabled}
          style={[
            styles.input,
            {
              color: colors.text,
              fontSize: fontSize.base,
            },
            style,
          ]}
          {...rest}
        />

        {rightIcon && <View style={styles.icon}>{rightIcon}</View>}
      </View>

      {(hint || error) && (
        <CText
          type="caption"
          style={{ color: error ? colors.error : colors.textSecondary }}
        >
          {error ?? hint}
        </CText>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    gap: Spacing[1.5],
  },
  label: {
    marginBottom: 2,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    minHeight: 44,
    paddingHorizontal: Spacing.md,
  },
  input: {
    flex: 1,
    paddingVertical: Spacing.sm,
  },
  icon: {
    marginHorizontal: Spacing[1],
  },
});
