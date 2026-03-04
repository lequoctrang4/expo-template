/**
 * CImage  –  themed expo-image wrapper
 *
 * Thin wrapper around expo-image that integrates the app's border-radius token
 * system, shorthand width / height props, and a transition-ready placeholder
 * (accepts a blurhash string or a full ImageSource).
 *
 * All props of expo-image's Image are forwarded via rest-props.
 *
 * Props:
 *   source      – image source (uri, require, ImageSource object)
 *   width       – number or "%" string
 *   height      – number or "%" string
 *   fit         – contentFit: "cover" | "contain" | "fill" | "none" | "scale-down"
 *   rounded     – border-radius token key (e.g. "md", "xl", "full")
 *   placeholder – blurhash string OR an ImageSource for the low-res preview
 *   transition  – cross-fade duration in ms (default 200, set 0 to disable)
 */
import {
  Image as ExpoImage,
  type ImageContentFit,
  type ImageProps,
  type ImageSource,
} from "expo-image";
import React from "react";

import { BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

// ─── Types ────────────────────────────────────────────────────────────────────

export type CImageProps = Omit<
  ImageProps,
  "source" | "placeholder" | "contentFit" | "transition"
> & {
  source: ImageSource;
  width?: number | `${number}%`;
  height?: number | `${number}%`;
  /** contentFit mode – defaults to "cover" */
  fit?: ImageContentFit;
  /** Border-radius token key */
  rounded?: keyof typeof BorderRadius;
  /**
   * Loading placeholder.
   * Pass a blurhash string (e.g. "L6Pj0^jE…") or an ImageSource object.
   */
  placeholder?: ImageSource | string;
  /** Cross-fade duration in ms (default 200). Set 0 to disable. */
  transition?: number;
};

// ─── Component ────────────────────────────────────────────────────────────────

export function CImage({
  source,
  width,
  height,
  fit = "cover",
  rounded,
  placeholder,
  transition = 200,
  style,
  ...rest
}: CImageProps) {
  const { borderRadius } = useTheme();

  // Normalise placeholder: bare string → blurhash ImageSource
  const resolvedPlaceholder: ImageSource | undefined =
    typeof placeholder === "string" ? { blurhash: placeholder } : placeholder;

  return (
    <ExpoImage
      source={source}
      placeholder={resolvedPlaceholder}
      contentFit={fit}
      transition={transition}
      style={[
        {
          width,
          height,
          borderRadius: rounded ? borderRadius[rounded] : undefined,
        },
        style,
      ]}
      {...rest}
    />
  );
}
