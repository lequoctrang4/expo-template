/**
 * ToastHelpers  –  imperative helpers for showing themed toasts
 *
 * Usage (anywhere, no React context needed):
 *   ToastHelpers.show({ message: "Saved!" });
 *   ToastHelpers.showSuccess({ message: "Profile updated" });
 *   ToastHelpers.showError({ message: "Something went wrong" });
 *   ToastHelpers.showWarning({ message: "Check your input" });
 *
 * Requires <CToast ref={cToastRef} /> mounted at app root.
 */
import React from "react";
import { Text } from "react-native";

import { type CToastParams, cToastRef } from "@/components/core/c-toast";
import { Palette } from "@/constants/theme";

// ─── Icon helpers (inline — no external icon lib required) ────────────────────

const ToastIcon = ({ emoji, color }: { emoji: string; color: string }) => (
  <Text style={{ fontSize: 16, color }}>{emoji}</Text>
);

// ─── Helpers ─────────────────────────────────────────────────────────────────

export class ToastHelpers {
  /** Generic show — full control over params */
  static show = (params: CToastParams) => {
    cToastRef.current?.show(params);
  };

  /** Hide the current toast immediately */
  static hide = () => {
    cToastRef.current?.hide();
  };

  /** Green success toast */
  static showSuccess = ({
    message,
    position,
  }: Pick<CToastParams, "message" | "position">) => {
    cToastRef.current?.show({
      message,
      position,
      contentContainerStyle: {
        backgroundColor: "rgba(22, 163, 74, 0.92)", // green-600
      },
      messageStyle: {
        textAlign: "left",
        color: Palette.white,
      },
      icon: <ToastIcon emoji="✓" color={Palette.white} />,
    });
  };

  /** Red error toast */
  static showError = ({
    message,
    position,
  }: Pick<CToastParams, "message" | "position">) => {
    cToastRef.current?.show({
      message,
      position,
      contentContainerStyle: {
        backgroundColor: "rgba(220, 38, 38, 0.92)", // red-600
      },
      messageStyle: {
        textAlign: "left",
        color: Palette.white,
      },
      icon: <ToastIcon emoji="✕" color={Palette.white} />,
    });
  };

  /** Yellow warning toast */
  static showWarning = ({
    message,
    position,
  }: Pick<CToastParams, "message" | "position">) => {
    cToastRef.current?.show({
      message,
      position,
      contentContainerStyle: {
        backgroundColor: "rgba(202, 138, 4, 0.92)", // yellow-600
      },
      messageStyle: {
        textAlign: "left",
        color: Palette.white,
      },
      icon: <ToastIcon emoji="⚠" color={Palette.white} />,
    });
  };

  /** Blue info toast */
  static showInfo = ({
    message,
    position,
  }: Pick<CToastParams, "message" | "position">) => {
    cToastRef.current?.show({
      message,
      position,
      contentContainerStyle: {
        backgroundColor: "rgba(37, 99, 235, 0.92)", // blue-600
      },
      messageStyle: {
        textAlign: "left",
        color: Palette.white,
      },
      icon: <ToastIcon emoji="ℹ" color={Palette.white} />,
    });
  };
}
