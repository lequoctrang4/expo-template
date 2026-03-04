/**
 * CDivider  –  thin horizontal or vertical separator line
 */
import React from "react";
import { StyleSheet, View, type ViewProps } from "react-native";

import { useTheme } from "@/hooks/use-theme";

export type CDividerProps = ViewProps & {
  /** Axis of the divider. Default: horizontal */
  orientation?: "horizontal" | "vertical";
  /** Override the divider colour */
  color?: string;
  /** Thickness in pixels. Default: StyleSheet.hairlineWidth */
  thickness?: number;
};

export function CDivider({
  orientation = "horizontal",
  color,
  thickness = StyleSheet.hairlineWidth,
  style,
  ...rest
}: CDividerProps) {
  const { colors } = useTheme();

  const lineColor = color ?? colors.border;

  return (
    <View
      style={[
        orientation === "horizontal"
          ? { width: "100%", height: thickness, backgroundColor: lineColor }
          : { height: "100%", width: thickness, backgroundColor: lineColor },
        style,
      ]}
      {...rest}
    />
  );
}
