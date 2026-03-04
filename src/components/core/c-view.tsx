import { View, type ViewProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { type ThemeColor } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { buildBoxStyle, type BoxShorthandProps } from "./style-props";

/** Edges that can receive safe-area padding */
export type SafeEdge = "top" | "bottom" | "left" | "right";

export type CViewProps = ViewProps &
  BoxShorthandProps & {
    /** Override background for light mode (legacy) */
    lightColor?: string;
    /** Override background for dark mode (legacy) */
    darkColor?: string;
    /** Semantic colour token – sets backgroundColor (legacy, prefer bg=) */
    type?: ThemeColor;
    /**
     * Apply safe-area insets as padding on the specified edges.
     *
     * @example
     * <CView insets="top" />
     * <CView insets={["top", "bottom"]} />
     */
    insets?: SafeEdge | SafeEdge[];
    /**
     * Minimum padding to use on an inset edge when the device reports 0 for
     * that edge (e.g. non-notch devices, landscape without home indicator).
     * Defaults to 16.
     */
    insetFallback?: number;
  };

export function CView({
  style,
  lightColor,
  darkColor,
  type,
  insets,
  insetFallback = 16,
  // box shorthand props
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
  ...rest
}: CViewProps) {
  const { colors, scheme, shadow: themeShadow } = useTheme();
  const safeArea = useSafeAreaInsets();

  // Normalise insets prop → Set<SafeEdge>
  const edges = new Set<SafeEdge>(
    insets === undefined ? [] : Array.isArray(insets) ? insets : [insets],
  );

  // Resolve a safe inset for an edge — falls back to insetFallback when the
  // device reports 0 (flat-screen devices, landscape without a home indicator).
  const safeInset = (raw: number) => (raw === 0 ? insetFallback : raw);

  // Build safe-area padding (stacks on top of any explicit pt/pb/pl/pr)
  const insetStyle =
    edges.size > 0
      ? {
          paddingTop: edges.has("top")
            ? (pt ?? p ?? 0) + safeInset(safeArea.top)
            : undefined,
          paddingBottom: edges.has("bottom")
            ? (pb ?? p ?? 0) + safeInset(safeArea.bottom)
            : undefined,
          paddingLeft: edges.has("left")
            ? (pl ?? px ?? p ?? 0) + safeInset(safeArea.left)
            : undefined,
          paddingRight: edges.has("right")
            ? (pr ?? px ?? p ?? 0) + safeInset(safeArea.right)
            : undefined,
        }
      : undefined;

  // Legacy bg resolution – only applies when type / lightColor / darkColor is
  // explicitly provided. Without these props CView is transparent (RN default).
  const legacyBg =
    bg === undefined &&
    (type !== undefined || lightColor !== undefined || darkColor !== undefined)
      ? scheme === "light"
        ? (lightColor ?? colors[type ?? "background"])
        : (darkColor ?? colors[type ?? "background"])
      : undefined;

  const shorthandStyle = buildBoxStyle(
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
    },
    colors as unknown as Record<string, string>,
    themeShadow as unknown as Record<string, object>,
  );

  return (
    <View
      style={[
        legacyBg !== undefined ? { backgroundColor: legacyBg } : undefined,
        shorthandStyle,
        insetStyle,
        style,
      ]}
      {...rest}
    />
  );
}
