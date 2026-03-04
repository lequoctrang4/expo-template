/**
 * Shorthand style-prop helpers shared between CView and CText.
 *
 * Usage example:
 *   <CView row align="center" p={16} bg="backgroundElement" rounded="md" shadow="sm" />
 *   <CText size={FontSize.lg} weight="bold" color="primary" textAlign="center" />
 */

import type { FlexStyle, TextStyle, ViewStyle } from "react-native";

import {
  BorderRadius,
  type ShadowScale,
  type ThemeColor,
} from "@/constants/theme";

// ─── Types ────────────────────────────────────────────────────────────────────

export type FlexJustify =
  | "flex-start"
  | "center"
  | "flex-end"
  | "space-between"
  | "space-around"
  | "space-evenly";

export type FlexAlign = FlexStyle["alignItems"];

export type SpacingProp = number;

/** Props that control box layout (shared by CView and CText) */
export type BoxShorthandProps = {
  // ── Padding ──────────────────────────────────────────────────────────────
  /** padding */
  p?: SpacingProp;
  /** paddingHorizontal */
  px?: SpacingProp;
  /** paddingVertical */
  py?: SpacingProp;
  /** paddingTop */
  pt?: SpacingProp;
  /** paddingBottom */
  pb?: SpacingProp;
  /** paddingLeft */
  pl?: SpacingProp;
  /** paddingRight */
  pr?: SpacingProp;

  // ── Margin ───────────────────────────────────────────────────────────────
  /** margin */
  m?: SpacingProp;
  /** marginHorizontal */
  mx?: SpacingProp;
  /** marginVertical */
  my?: SpacingProp;
  /** marginTop */
  mt?: SpacingProp;
  /** marginBottom */
  mb?: SpacingProp;
  /** marginLeft */
  ml?: SpacingProp;
  /** marginRight */
  mr?: SpacingProp;

  // ── Sizing ───────────────────────────────────────────────────────────────
  /** width */
  w?: number | `${number}%` | "auto";
  /** height */
  h?: number | `${number}%` | "auto";
  /** minWidth */
  minW?: number | `${number}%`;
  /** minHeight */
  minH?: number | `${number}%`;
  /** maxWidth */
  maxW?: number | `${number}%`;
  /** maxHeight */
  maxH?: number | `${number}%`;

  // ── Flex layout ──────────────────────────────────────────────────────────
  /** flex number (1 = flex:1) */
  flex?: number;
  /** flexDirection: 'row' */
  row?: boolean;
  /** flexDirection: 'column' (default, useful when resetting row) */
  col?: boolean;
  /** flexDirection: 'row-reverse' (use with row) or 'column-reverse' (use with col) */
  reverse?: boolean;
  /** flexWrap: 'wrap' */
  wrap?: boolean;
  /** alignItems */
  align?: FlexAlign;
  /** justifyContent */
  justify?: FlexJustify;
  /** alignSelf */
  self?: FlexStyle["alignSelf"];
  /** gap */
  gap?: SpacingProp;
  /** rowGap */
  rowGap?: SpacingProp;
  /** columnGap */
  colGap?: SpacingProp;

  // ── Appearance ───────────────────────────────────────────────────────────
  /** Background colour – semantic ThemeColor key OR raw CSS/hex string */
  bg?: ThemeColor | (string & {});
  /** Shadow scale key – resolves against the active scheme's shadow tokens */
  shadow?: ShadowScale;
  /** Border radius token key */
  rounded?: keyof typeof BorderRadius;
  /** opacity 0–1 */
  opacity?: number;
  /** borderWidth */
  border?: number;
  /** borderColor – semantic ThemeColor key OR raw string */
  borderColor?: ThemeColor | (string & {});

  // ── Position ─────────────────────────────────────────────────────────────
  /** position */
  position?: "relative" | "absolute";
  /** top */
  top?: number | `${number}%`;
  /** bottom */
  bottom?: number | `${number}%`;
  /** left */
  left?: number | `${number}%`;
  /** right */
  right?: number | `${number}%`;
  /** zIndex */
  zIndex?: number;

  // ── Overflow ─────────────────────────────────────────────────────────────
  overflow?: "visible" | "hidden" | "scroll";
};

/** Typography shorthand props (CText only) */
export type TextShorthandProps = {
  /** fontSize (pass a number or FontSize.* value) */
  size?: number;
  /** fontWeight key or literal weight string */
  weight?:
    | "regular"
    | "medium"
    | "semibold"
    | "bold"
    | "extrabold"
    | TextStyle["fontWeight"];
  /** fontStyle: italic */
  italic?: boolean;
  /** textDecorationLine: underline */
  underline?: boolean;
  /** lineHeight (pass a number or LineHeight.* value) */
  lineH?: number;
  /** letterSpacing (pass a number or LetterSpacing.* value) */
  tracking?: number;
  /** textAlign */
  textAlign?: TextStyle["textAlign"];
  /** Text colour – semantic ThemeColor key OR raw string */
  color?: ThemeColor | (string & {});
};

// ─── Resolve helpers ─────────────────────────────────────────────────────────

type ResolvedColors = Record<string, string>;

/** Resolve a bg/borderColor/color value: if it is a ThemeColor key, return the
 *  current-scheme value, otherwise return the raw string. */
export function resolveColor(val: string, themeColors: ResolvedColors): string {
  return (
    val in themeColors ? themeColors[val as keyof typeof themeColors] : val
  ) as string;
}

const FONT_WEIGHTS: Record<string, TextStyle["fontWeight"]> = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800",
};

/** Convert box shorthand props → a flat ViewStyle / TextStyle object.
 *  Pass the resolved theme shadow map and colors map so tokens are resolved. */
export function buildBoxStyle(
  props: BoxShorthandProps,
  themeColors: ResolvedColors,
  themeShadow: Record<string, object>,
): ViewStyle {
  const {
    p,
    px,
    py,
    pt,
    pb,
    pl,
    pr,
    m,
    mx,
    my,
    mt,
    mb,
    ml,
    mr,
    w,
    h,
    minW,
    minH,
    maxW,
    maxH,
    flex,
    row,
    col,
    reverse,
    wrap,
    align,
    justify,
    self,
    gap,
    rowGap,
    colGap,
    bg,
    shadow,
    rounded,
    opacity,
    border,
    borderColor,
    position,
    top,
    bottom,
    left,
    right,
    zIndex,
    overflow,
  } = props;

  // Flex direction
  let flexDirection: ViewStyle["flexDirection"];
  if (row) flexDirection = reverse ? "row-reverse" : "row";
  else if (col) flexDirection = reverse ? "column-reverse" : "column";
  else if (reverse) flexDirection = "column-reverse"; // reverse alone → column-reverse

  const style: ViewStyle = {};

  // Padding
  if (p !== undefined) style.padding = p;
  if (px !== undefined) style.paddingHorizontal = px;
  if (py !== undefined) style.paddingVertical = py;
  if (pt !== undefined) style.paddingTop = pt;
  if (pb !== undefined) style.paddingBottom = pb;
  if (pl !== undefined) style.paddingLeft = pl;
  if (pr !== undefined) style.paddingRight = pr;

  // Margin
  if (m !== undefined) style.margin = m;
  if (mx !== undefined) style.marginHorizontal = mx;
  if (my !== undefined) style.marginVertical = my;
  if (mt !== undefined) style.marginTop = mt;
  if (mb !== undefined) style.marginBottom = mb;
  if (ml !== undefined) style.marginLeft = ml;
  if (mr !== undefined) style.marginRight = mr;

  // Sizing
  if (w !== undefined) style.width = w as FlexStyle["width"];
  if (h !== undefined) style.height = h as FlexStyle["height"];
  if (minW !== undefined) style.minWidth = minW as FlexStyle["minWidth"];
  if (minH !== undefined) style.minHeight = minH as FlexStyle["minHeight"];
  if (maxW !== undefined) style.maxWidth = maxW as FlexStyle["maxWidth"];
  if (maxH !== undefined) style.maxHeight = maxH as FlexStyle["maxHeight"];

  // Flex
  if (flex !== undefined) style.flex = flex;
  if (flexDirection) style.flexDirection = flexDirection;
  if (wrap) style.flexWrap = "wrap";
  if (align !== undefined) style.alignItems = align;
  if (justify !== undefined) style.justifyContent = justify;
  if (self !== undefined) style.alignSelf = self;
  if (gap !== undefined) style.gap = gap;
  if (rowGap !== undefined) style.rowGap = rowGap;
  if (colGap !== undefined) style.columnGap = colGap;

  // Background
  if (bg !== undefined) style.backgroundColor = resolveColor(bg, themeColors);

  // Shadow (spread all shadow token fields)
  if (shadow !== undefined && shadow in themeShadow) {
    Object.assign(style, themeShadow[shadow]);
  }

  // Border radius
  if (rounded !== undefined) style.borderRadius = BorderRadius[rounded];

  // Misc
  if (opacity !== undefined) style.opacity = opacity;
  if (border !== undefined) style.borderWidth = border;
  if (borderColor !== undefined)
    style.borderColor = resolveColor(borderColor, themeColors);

  // Position
  if (position !== undefined) style.position = position;
  if (top !== undefined) style.top = top as FlexStyle["top"];
  if (bottom !== undefined) style.bottom = bottom as FlexStyle["bottom"];
  if (left !== undefined) style.left = left as FlexStyle["left"];
  if (right !== undefined) style.right = right as FlexStyle["right"];
  if (zIndex !== undefined) style.zIndex = zIndex;

  // Overflow
  if (overflow !== undefined) style.overflow = overflow;

  return style;
}

/** Convert text shorthand props → a flat TextStyle object. */
export function buildTextStyle(
  props: TextShorthandProps,
  themeColors: ResolvedColors,
): TextStyle {
  const { size, weight, italic, underline, lineH, tracking, textAlign, color } =
    props;
  const style: TextStyle = {};

  if (size !== undefined) style.fontSize = size;
  if (weight !== undefined)
    style.fontWeight =
      FONT_WEIGHTS[weight] ?? (weight as TextStyle["fontWeight"]);
  if (italic) style.fontStyle = "italic";
  if (underline) style.textDecorationLine = "underline";
  if (lineH !== undefined) style.lineHeight = lineH;
  if (tracking !== undefined) style.letterSpacing = tracking;
  if (textAlign !== undefined) style.textAlign = textAlign;
  if (color !== undefined) style.color = resolveColor(color, themeColors);

  return style;
}
