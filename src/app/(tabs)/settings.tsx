import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CCard, CSection, CText, CView } from "@/components/core";
import {
  BorderRadius,
  BottomTabInset,
  FontSize,
  FontWeight,
  MaxContentWidth,
  Palette,
  Shadow,
  Spacing,
} from "@/constants/theme";
import {
  useThemePreference,
  type ThemePreference,
} from "@/context/theme-preference";
import { useTheme } from "@/hooks/use-theme";

// ─── Appearance option definition ────────────────────────────────────────────

type AppearanceOption = {
  value: ThemePreference;
  label: string;
  description: string;
  icon: { ios: string; android: string; web: string };
};

const APPEARANCE_OPTIONS: AppearanceOption[] = [
  {
    value: "system",
    label: "System",
    description: "Follows your device setting",
    icon: {
      ios: "circle.lefthalf.filled",
      android: "brightness_auto",
      web: "brightness_auto",
    },
  },
  {
    value: "light",
    label: "Light",
    description: "Always use light mode",
    icon: { ios: "sun.max", android: "light_mode", web: "light_mode" },
  },
  {
    value: "dark",
    label: "Dark",
    description: "Always use dark mode",
    icon: { ios: "moon", android: "dark_mode", web: "dark_mode" },
  },
];

// ─── Main screen ─────────────────────────────────────────────────────────────

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { colors, spacing, scheme } = useTheme();
  const { preference, setPreference } = useThemePreference();

  const paddingBottom = insets.bottom + BottomTabInset + spacing.md;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.contentContainer,
        Platform.select({
          android: {
            paddingTop: insets.top,
            paddingHorizontal: spacing.md,
            paddingBottom,
          },
          default: {
            paddingBottom,
          },
        }),
      ]}
    >
      <View style={[styles.inner, { maxWidth: MaxContentWidth }]}>
        {/* ── Page title ─────────────────────────────────────────────────── */}
        <View style={styles.pageHeader}>
          <CText type="title">Settings</CText>
          <CText type="small" themeColor="textSecondary">
            Personalise your experience
          </CText>
        </View>

        {/* ── Account card ──────────────────────────────────────────────── */}
        <CSection title="Account">
          <CCard shadow="sm" padding={0}>
            <AccountRow
              icon={{
                ios: "person.crop.circle",
                android: "account_circle",
                web: "account_circle",
              }}
              label="Sign In"
              description="Access your account"
              onPress={() => router.push("/(auth)/login")}
            />
            <AccountRow
              icon={{
                ios: "person.badge.plus",
                android: "person_add",
                web: "person_add",
              }}
              label="Create Account"
              description="Sign up for free"
              onPress={() => router.push("/(auth)/signup")}
              last
            />
          </CCard>
        </CSection>

        {/* ── Appearance card ────────────────────────────────────────────── */}
        <CSection title="Appearance">
          <CCard shadow="sm" padding={0}>
            {APPEARANCE_OPTIONS.map((option, idx) => (
              <AppearanceRow
                key={option.value}
                option={option}
                selected={preference === option.value}
                isLast={idx === APPEARANCE_OPTIONS.length - 1}
                onPress={() => setPreference(option.value)}
              />
            ))}
          </CCard>
        </CSection>

        {/* ── Live preview ───────────────────────────────────────────────── */}
        <CSection title="Preview">
          <CCard shadow="sm" style={{ gap: Spacing.md }}>
            <CText
              type="small"
              themeColor="textSecondary"
              style={styles.previewLabel}
            >
              Active scheme: <CText type="smallBold">{scheme}</CText>
            </CText>

            {/* Colour swatches */}
            <View style={styles.swatchRow}>
              {(
                [
                  ["background", "Background"],
                  ["backgroundElement", "Element"],
                  ["primary", "Primary"],
                  ["success", "Success"],
                  ["error", "Error"],
                  ["warning", "Warning"],
                ] as const
              ).map(([key, label]) => (
                <View key={key} style={styles.swatchItem}>
                  <View
                    style={[
                      styles.swatch,
                      {
                        backgroundColor: colors[key],
                        borderColor: colors.border,
                        borderWidth: key === "background" ? 1 : 0,
                      },
                    ]}
                  />
                  <CText
                    type="caption"
                    themeColor="textSecondary"
                    numberOfLines={1}
                  >
                    {label}
                  </CText>
                </View>
              ))}
            </View>

            {/* Typography sample */}
            <View
              style={[styles.typographyBox, { borderColor: colors.border }]}
            >
              <CText type="subtitle">The quick brown fox</CText>
              <CText type="default">
                Aa Bb Cc — Regular body text at {FontSize.base}pt.
              </CText>
              <CText type="small" themeColor="textSecondary">
                Small secondary text at {FontSize.sm}pt.
              </CText>
              <CText type="code">const theme = useTheme();</CText>
            </View>
          </CCard>
        </CSection>

        {/* ── Design Tokens reference ────────────────────────────────────── */}
        <CSection title="Design Tokens">
          <CCard shadow="sm" padding={0}>
            <TokenRow label="Base font size" value={`${FontSize.base}pt`} />
            <TokenRow label="Body font weight" value={FontWeight.medium} />
            <TokenRow label="Spacing unit" value="4 pt grid" />
            <TokenRow
              label="Border radius (md)"
              value={`${BorderRadius.md}pt`}
            />
            <TokenRow
              label="Shadow (sm) elevation"
              value={`${Shadow[scheme].sm.elevation}`}
              last
            />
          </CCard>
        </CSection>
      </View>
    </ScrollView>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function AccountRow({
  icon,
  label,
  description,
  onPress,
  last,
}: {
  icon: { ios: string; android: string; web: string };
  label: string;
  description: string;
  onPress: () => void;
  last?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.appearanceRow,
        !last && {
          borderBottomColor: colors.border,
          borderBottomWidth: StyleSheet.hairlineWidth,
        },
      ]}
    >
      <CView
        w={40}
        h={40}
        bg="primary"
        rounded="md"
        align="center"
        justify="center"
      >
        <SymbolView name={icon as any} size={18} tintColor={Palette.white} />
      </CView>
      <CView flex={1} gap={2}>
        <CText type="default">{label}</CText>
        <CText type="caption" themeColor="textSecondary">
          {description}
        </CText>
      </CView>
      <SymbolView
        name={{
          ios: "chevron.right",
          android: "chevron_right",
          web: "chevron_right",
        }}
        size={14}
        tintColor={colors.textSecondary}
      />
    </TouchableOpacity>
  );
}

function AppearanceRow({
  option,
  selected,
  isLast,
  onPress,
}: {
  option: AppearanceOption;
  selected: boolean;
  isLast: boolean;
  onPress: () => void;
}) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.appearanceRow,
        !isLast && {
          borderBottomColor: colors.border,
          borderBottomWidth: StyleSheet.hairlineWidth,
        },
      ]}
    >
      {/* Icon pill */}
      <CView
        w={40}
        h={40}
        bg={selected ? "primary" : "backgroundSelected"}
        rounded="md"
        align="center"
        justify="center"
      >
        <SymbolView
          name={option.icon as any}
          size={18}
          tintColor={selected ? Palette.white : colors.textSecondary}
        />
      </CView>

      {/* Labels */}
      <CView flex={1} gap={2}>
        <CText
          type="default"
          style={{
            fontWeight: selected ? FontWeight.semibold : FontWeight.medium,
          }}
        >
          {option.label}
        </CText>
        <CText type="caption" themeColor="textSecondary">
          {option.description}
        </CText>
      </CView>

      {/* Checkmark */}
      {selected && (
        <SymbolView
          name={{
            ios: "checkmark.circle.fill",
            android: "check_circle",
            web: "check_circle",
          }}
          size={20}
          tintColor={colors.primary}
        />
      )}
    </TouchableOpacity>
  );
}

function TokenRow({
  label,
  value,
  last,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <CView
      row
      justify="space-between"
      align="center"
      px={Spacing.md}
      py={Spacing[3]}
      style={
        !last && {
          borderBottomColor: colors.border,
          borderBottomWidth: StyleSheet.hairlineWidth,
        }
      }
    >
      <CText type="small" themeColor="textSecondary">
        {label}
      </CText>
      <CText type="code">{value}</CText>
    </CView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  contentContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  inner: {
    flexGrow: 1,
    paddingHorizontal: Spacing.md,
  },
  pageHeader: {
    gap: Spacing.xs,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  // Appearance
  appearanceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },

  // Preview
  previewLabel: {
    marginBottom: Spacing.xs,
  },
  swatchRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  swatchItem: {
    alignItems: "center",
    gap: 4,
    minWidth: 52,
  },
  swatch: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
  },
  typographyBox: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: Spacing.md,
    gap: Spacing.sm,
  },
});
