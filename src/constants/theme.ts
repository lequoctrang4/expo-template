/**
 * Design Tokens
 *
 * Single source of truth for the app's visual language.
 * Auto-switches between light and dark based on the device setting.
 *
 * Sections:
 *  1. Primitive palette   – raw colour values, never used directly in UI
 *  2. Semantic colours    – light / dark maps
 *  3. Typography          – fontSize, fontWeight, lineHeight, letterSpacing, fontFamily
 *  4. Spacing             – 4-pt base grid
 *  5. Border radius       – named scale
 *  6. Shadows             – platform-aware (iOS shadow props / Android elevation)
 *  7. Theme builder       – buildTheme(scheme) → full Theme object
 *  8. Types & helpers
 */

import "@/global.css";

import { Platform } from "react-native";

// ─────────────────────────────────────────────────────────────────────────────
// 1. Primitive palette
// ─────────────────────────────────────────────────────────────────────────────
export const Palette = {
  // Neutrals
  white: "#FFFFFF",
  black: "#000000",
  gray50: "#F9FAFB",
  gray100: "#F3F4F6",
  gray200: "#E5E7EB",
  gray300: "#D1D5DB",
  gray400: "#9CA3AF",
  gray500: "#6B7280",
  gray600: "#4B5563",
  gray700: "#374151",
  gray800: "#1F2937",
  gray900: "#111827",

  // Brand – blue
  blue50: "#EFF6FF",
  blue100: "#DBEAFE",
  blue200: "#BFDBFE",
  blue300: "#93C5FD",
  blue400: "#60A5FA",
  blue500: "#3B82F6",
  blue600: "#2563EB",
  blue700: "#1D4ED8",

  // Semantic status
  green400: "#4ADE80",
  green600: "#16A34A",
  red400: "#F87171",
  red600: "#DC2626",
  yellow400: "#FACC15",
  yellow600: "#CA8A04",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 2. Semantic colour tokens  (light / dark)
// ─────────────────────────────────────────────────────────────────────────────
export const Colors = {
  light: {
    // Surfaces
    background: Palette.white,
    backgroundElement: "#F0F0F3",
    backgroundSelected: "#E0E1E6",
    backgroundOverlay: "rgba(0,0,0,0.04)",

    // Text
    text: Palette.gray900,
    textSecondary: Palette.gray500,
    textDisabled: Palette.gray300,
    textInverse: Palette.white,

    // Brand
    primary: Palette.blue600,
    primaryHover: Palette.blue700,
    primarySubtle: Palette.blue50,

    // Borders & dividers
    border: Palette.gray200,
    borderStrong: Palette.gray400,

    // Status
    success: Palette.green600,
    error: Palette.red600,
    warning: Palette.yellow600,

    // Misc
    shadow: "rgba(0,0,0,0.12)",
    tint: Palette.blue600,
    tabIconDefault: Palette.gray400,
    tabIconSelected: Palette.blue600,
  },
  dark: {
    // Surfaces
    background: Palette.gray900,
    backgroundElement: "#212225",
    backgroundSelected: "#2E3135",
    backgroundOverlay: "rgba(255,255,255,0.06)",

    // Text
    text: Palette.white,
    textSecondary: "#B0B4BA",
    textDisabled: Palette.gray600,
    textInverse: Palette.gray900,

    // Brand
    primary: Palette.blue400,
    primaryHover: Palette.blue300,
    primarySubtle: "rgba(59,130,246,0.15)",

    // Borders & dividers
    border: Palette.gray700,
    borderStrong: Palette.gray500,

    // Status
    success: Palette.green400,
    error: Palette.red400,
    warning: Palette.yellow400,

    // Misc
    shadow: "rgba(0,0,0,0.40)",
    tint: Palette.blue400,
    tabIconDefault: Palette.gray500,
    tabIconSelected: Palette.blue400,
  },
} as const;

export type ColorScheme = "light" | "dark";
export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

// ─────────────────────────────────────────────────────────────────────────────
// 3. Typography
// ─────────────────────────────────────────────────────────────────────────────
export const FontFamily = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
})!;

/** @deprecated use FontFamily */
export const Fonts = FontFamily;

export const FontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  base: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 30,
  "4xl": 36,
  "5xl": 48,
} as const;

export const FontWeight = {
  regular: "400" as const,
  medium: "500" as const,
  semibold: "600" as const,
  bold: "700" as const,
  extrabold: "800" as const,
};

export const LineHeight = {
  tight: 1.1, // for headings – multiply by fontSize
  snug: 1.25,
  normal: 1.5,
  relaxed: 1.625,

  // Pre-calculated values used by ThemedText variants (fontSize * ratio ≈)
  xs: 16,
  sm: 20,
  md: 22,
  base: 24,
  lg: 28,
  xl: 30,
  "2xl": 34,
  "3xl": 40,
  "4xl": 46,
  "5xl": 54,
} as const;

export const LetterSpacing = {
  tighter: -0.8,
  tight: -0.4,
  normal: 0,
  wide: 0.4,
  wider: 0.8,
  widest: 1.6,
} as const;

/** Named text variant presets */
export const Typography = {
  display: {
    fontFamily: FontFamily.sans,
    fontSize: FontSize["5xl"],
    fontWeight: FontWeight.bold,
    lineHeight: LineHeight["5xl"],
    letterSpacing: LetterSpacing.tighter,
  },
  h1: {
    fontFamily: FontFamily.sans,
    fontSize: FontSize["4xl"],
    fontWeight: FontWeight.bold,
    lineHeight: LineHeight["4xl"],
    letterSpacing: LetterSpacing.tight,
  },
  h2: {
    fontFamily: FontFamily.sans,
    fontSize: FontSize["3xl"],
    fontWeight: FontWeight.semibold,
    lineHeight: LineHeight["3xl"],
    letterSpacing: LetterSpacing.tight,
  },
  h3: {
    fontFamily: FontFamily.sans,
    fontSize: FontSize["2xl"],
    fontWeight: FontWeight.semibold,
    lineHeight: LineHeight["2xl"],
    letterSpacing: LetterSpacing.normal,
  },
  h4: {
    fontFamily: FontFamily.sans,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.semibold,
    lineHeight: LineHeight.xl,
    letterSpacing: LetterSpacing.normal,
  },
  bodyLg: {
    fontFamily: FontFamily.sans,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.lg,
    letterSpacing: LetterSpacing.normal,
  },
  body: {
    fontFamily: FontFamily.sans,
    fontSize: FontSize.base,
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.base,
    letterSpacing: LetterSpacing.normal,
  },
  bodySm: {
    fontFamily: FontFamily.sans,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.sm,
    letterSpacing: LetterSpacing.normal,
  },
  caption: {
    fontFamily: FontFamily.sans,
    fontSize: FontSize.xs,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.xs,
    letterSpacing: LetterSpacing.wide,
  },
  label: {
    fontFamily: FontFamily.sans,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    lineHeight: LineHeight.sm,
    letterSpacing: LetterSpacing.wide,
  },
  code: {
    fontFamily: FontFamily.mono,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.sm,
    letterSpacing: LetterSpacing.normal,
  },
  link: {
    fontFamily: FontFamily.sans,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.sm,
    letterSpacing: LetterSpacing.normal,
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 4. Spacing  (4-pt base grid)
// ─────────────────────────────────────────────────────────────────────────────
export const Spacing = {
  px: 1,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  3.5: 14,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  32: 128,

  // Semantic aliases (map to above values)
  /** 2  */ xs: 4,
  /** 8  */ sm: 8,
  /** 16 */ md: 16,
  /** 24 */ lg: 24,
  /** 32 */ xl: 32,
  /** 48 */ "2xl": 48,
  /** 64 */ "3xl": 64,

  // Legacy aliases kept for backwards-compat
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 5. Border radius
// ─────────────────────────────────────────────────────────────────────────────
export const BorderRadius = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  "2xl": 24,
  "3xl": 32,
  full: 9999,
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 6. Shadows  (platform-aware)
//    On iOS: shadow* props   |   On Android: elevation
//    Use spread operator: <View style={[Shadow.md[scheme], myStyle]} />
// ─────────────────────────────────────────────────────────────────────────────
type ShadowToken = {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
};

function makeShadow(
  color: string,
  offset: { width: number; height: number },
  opacity: number,
  radius: number,
  elevation: number,
): ShadowToken {
  return {
    shadowColor: color,
    shadowOffset: offset,
    shadowOpacity: opacity,
    shadowRadius: radius,
    elevation,
  };
}

export const Shadow = {
  light: {
    none: makeShadow("#000", { width: 0, height: 0 }, 0, 0, 0),
    xs: makeShadow("#000", { width: 0, height: 1 }, 0.04, 1, 1),
    sm: makeShadow("#000", { width: 0, height: 1 }, 0.08, 2, 2),
    md: makeShadow("#000", { width: 0, height: 2 }, 0.1, 6, 4),
    lg: makeShadow("#000", { width: 0, height: 4 }, 0.12, 12, 8),
    xl: makeShadow("#000", { width: 0, height: 8 }, 0.14, 20, 16),
    "2xl": makeShadow("#000", { width: 0, height: 12 }, 0.16, 28, 24),
  },
  dark: {
    none: makeShadow("#000", { width: 0, height: 0 }, 0, 0, 0),
    xs: makeShadow("#000", { width: 0, height: 1 }, 0.2, 1, 1),
    sm: makeShadow("#000", { width: 0, height: 1 }, 0.3, 2, 2),
    md: makeShadow("#000", { width: 0, height: 2 }, 0.4, 6, 4),
    lg: makeShadow("#000", { width: 0, height: 4 }, 0.5, 12, 8),
    xl: makeShadow("#000", { width: 0, height: 8 }, 0.6, 20, 16),
    "2xl": makeShadow("#000", { width: 0, height: 12 }, 0.7, 28, 24),
  },
} as const;

export type ShadowScale = keyof typeof Shadow.light;

// ─────────────────────────────────────────────────────────────────────────────
// 7. Full theme builder
// ─────────────────────────────────────────────────────────────────────────────
export function buildTheme(scheme: ColorScheme) {
  return {
    scheme,
    colors: Colors[scheme],
    typography: Typography,
    fontSize: FontSize,
    fontWeight: FontWeight,
    fontFamily: FontFamily,
    lineHeight: LineHeight,
    letterSpacing: LetterSpacing,
    spacing: Spacing,
    borderRadius: BorderRadius,
    shadow: Shadow[scheme],
  } as const;
}

export type Theme = ReturnType<typeof buildTheme>;

// ─────────────────────────────────────────────────────────────────────────────
// 8. Misc layout helpers
// ─────────────────────────────────────────────────────────────────────────────
export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
