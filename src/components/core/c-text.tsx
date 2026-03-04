import { StyleSheet, Text, type TextProps, type TextStyle } from "react-native";

import { Typography, type ThemeColor } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import {
  buildBoxStyle,
  buildTextStyle,
  type BoxShorthandProps,
  type TextShorthandProps,
} from "./style-props";

export type CTextType =
  | "default"
  | "title"
  | "small"
  | "smallBold"
  | "subtitle"
  | "link"
  | "linkPrimary"
  | "code"
  | "caption"
  | "label";

export type CTextProps = TextProps &
  TextShorthandProps &
  Omit<BoxShorthandProps, "align" | "overflow"> & {
    /** Named typography variant */
    type?: CTextType;
    /** Semantic colour token (legacy – prefer color=) */
    themeColor?: ThemeColor;
  };

export function CText({
  style,
  type = "default",
  themeColor,
  // text shorthand
  size,
  weight,
  italic,
  underline,
  lineH,
  tracking,
  textAlign,
  color,
  // box shorthand (layout / spacing)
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
  ...rest
}: CTextProps) {
  const { colors, shadow: themeShadow } = useTheme();

  // The legacy themeColor / type-based colour sits as the base; `color=` overrides
  const baseColor = colors[themeColor ?? "text"];

  const textStyle = buildTextStyle(
    { size, weight, italic, underline, lineH, tracking, textAlign, color },
    colors as unknown as Record<string, string>,
  );

  const boxStyle = buildBoxStyle(
    {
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
    },
    colors as unknown as Record<string, string>,
    themeShadow as unknown as Record<string, object>,
  );

  return (
    <Text
      style={[
        { color: baseColor },
        type === "default" && styles.default,
        type === "title" && styles.title,
        type === "small" && styles.small,
        type === "smallBold" && styles.smallBold,
        type === "subtitle" && styles.subtitle,
        type === "link" && styles.link,
        type === "linkPrimary" && styles.linkPrimary,
        type === "code" && styles.code,
        type === "caption" && styles.caption,
        type === "label" && styles.label,
        boxStyle as unknown as TextStyle,
        textStyle,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: Typography.body,
  title: Typography.h1,
  small: Typography.bodySm,
  smallBold: { ...Typography.bodySm, fontWeight: "700" },
  subtitle: Typography.h2,
  link: Typography.link,
  linkPrimary: { ...Typography.link, color: "#3c87f7" },
  code: Typography.code,
  caption: Typography.caption,
  label: Typography.label,
});
