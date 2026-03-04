/**
 * CToast  –  lightweight global toast notification
 *
 * Globally imperative — call via the exported ref or ToastHelpers:
 *   cToastRef.current?.show({ message: "Saved!" });
 *
 * Features:
 *   - fade-in / fade-out animation (Animated API)
 *   - top / bottom positioning with safe-area awareness
 *   - optional left icon slot
 *   - optional manual-close ✕ button
 *   - auto-dismisses after 2.5 s (debounced on rapid calls)
 *
 * Mount once at root (inside SafeAreaProvider):
 *   <CToast ref={cToastRef} />
 */
import React, {
  createRef,
  forwardRef,
  type ReactNode,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Animated,
  StyleSheet,
  type TextStyle,
  TouchableOpacity,
  View,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Palette, Spacing } from "@/constants/theme";

import { CText } from "./c-text";

// ─── Public types ─────────────────────────────────────────────────────────────

export type CToastParams = {
  /** Main message text */
  message: string;
  /** Optional ReactNode rendered to the left of the message */
  icon?: ReactNode;
  /** Override the inner container style */
  contentContainerStyle?: ViewStyle;
  /** Override the message text style */
  messageStyle?: TextStyle;
  /** Default: "bottom" */
  position?: "top" | "bottom";
  /** Show a manual ✕ dismiss button; toast will NOT auto-close */
  isManualClose?: boolean;
};

export type CToastHandle = {
  show: (params: CToastParams) => void;
  hide: () => void;
};

// ─── Singleton ref (attach to <CToast ref={cToastRef} />) ─────────────────────
export const cToastRef = createRef<CToastHandle>();

// ─── Module-level timer (intentionally outside component) ─────────────────────
let _dismissTimer: ReturnType<typeof setTimeout> | null = null;

const ANIM_DURATION = 280;
const AUTO_CLOSE_MS = 2500;

// ─── Component ────────────────────────────────────────────────────────────────

export const CToast = forwardRef<CToastHandle, object>((_, ref) => {
  const [visible, setVisible] = useState(false);
  const [params, setParams] = useState<CToastParams>();
  const opacity = useRef(new Animated.Value(0)).current;
  const { top, bottom } = useSafeAreaInsets();

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (_dismissTimer) {
        clearTimeout(_dismissTimer);
        _dismissTimer = null;
      }
    };
  }, []);

  const fadeOut = useCallback(
    (cb?: () => void) => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: ANIM_DURATION,
        useNativeDriver: true,
      }).start(cb);
    },
    [opacity],
  );

  const hide = useCallback(() => {
    if (_dismissTimer) {
      clearTimeout(_dismissTimer);
      _dismissTimer = null;
    }
    fadeOut(() => setVisible(false));
  }, [fadeOut]);

  const show = useCallback(
    (p: CToastParams) => {
      // Cancel any pending auto-dismiss
      if (_dismissTimer) {
        clearTimeout(_dismissTimer);
        _dismissTimer = null;
      }

      setParams(p);
      setVisible(true);

      // Reset opacity to 0, then fade in
      opacity.setValue(0);
      Animated.timing(opacity, {
        toValue: 1,
        delay: 60,
        duration: ANIM_DURATION,
        useNativeDriver: true,
      }).start();

      // Auto-dismiss unless caller wants manual close
      if (!p.isManualClose) {
        _dismissTimer = setTimeout(() => {
          fadeOut(() => setVisible(false));
        }, AUTO_CLOSE_MS);
      }
    },
    [fadeOut, opacity],
  );

  useImperativeHandle(ref, () => ({ show, hide }), [show, hide]);

  const positionStyle = useMemo<ViewStyle>(() => {
    return params?.position === "top"
      ? { top: top + Spacing.lg }
      : { bottom: bottom + Spacing.lg };
  }, [bottom, params?.position, top]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[styles.container, { opacity }, positionStyle]}
      pointerEvents="box-none"
    >
      <View style={[styles.content, params?.contentContainerStyle]}>
        {params?.icon != null && (
          <View style={styles.iconWrap}>{params.icon}</View>
        )}

        <CText type="body" style={[styles.message, params?.messageStyle]}>
          {params?.message}
        </CText>

        {params?.isManualClose === true && (
          <TouchableOpacity
            onPress={hide}
            activeOpacity={0.7}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={styles.closeBtn}
          >
            <CText style={styles.closeIcon}>✕</CText>
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );
});

CToast.displayName = "CToast";

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: Spacing.lg,
    right: Spacing.lg,
    zIndex: 9999,
    elevation: 9999,
    alignItems: "center",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
    backgroundColor: "rgba(20, 20, 25, 0.93)",
    borderRadius: 12,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 12,
    gap: Spacing.sm,
  },
  iconWrap: {
    flexShrink: 0,
  },
  message: {
    flex: 1,
    color: Palette.white,
    textAlign: "center",
  },
  closeBtn: {
    flexShrink: 0,
    marginLeft: Spacing.xs,
  },
  closeIcon: {
    color: Palette.gray400,
    fontSize: 14,
  },
});
