/**
 * CBottomModal  –  themed bottom-sheet modal
 *
 * Wraps @gorhom/bottom-sheet's BottomSheetModal with:
 *   - themed backdrop (0.5 opacity, closes on tap)
 *   - optional title + subtitle header
 *   - optional action buttons row (row or column layout)
 *   - Android hardware-back-button dismiss
 *   - safe-area aware bottom padding
 *
 * Usage:
 *   const ref = useRef<CBottomModalHandle>(null);
 *   ref.current?.present();
 *   ref.current?.dismiss();
 *
 *   <CBottomModal ref={ref} title="Confirm" actions={[...]}>
 *     <CText>Modal content</CText>
 *   </CBottomModal>
 */
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
  type BottomSheetModalProps,
} from "@gorhom/bottom-sheet";
import type { BottomSheetDefaultBackdropProps } from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetBackdrop/types";
import React, {
  forwardRef,
  useCallback,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import {
  BackHandler,
  StyleSheet,
  type ColorValue,
  type NativeEventSubscription,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { CButton, type CButtonProps } from "./c-button";
import { CText } from "./c-text";
import { CView } from "./c-view";

// ─── Types ────────────────────────────────────────────────────────────────────

export type CBottomModal = BottomSheetModal;

export type CBottomModalAction = {
  text: string;
  /** "cancel" renders a secondary button; default renders primary */
  style?: "cancel";
  onPress?: () => void;
  /** When true the modal stays open after onPress fires (default: dismisses) */
  disableDismiss?: boolean;
  disabled?: boolean;
  testID?: string;
  /** Extra props forwarded to CButton */
  buttonProps?: Omit<CButtonProps, "label" | "onPress" | "disabled">;
};

export type CBottomModalProps = Omit<
  BottomSheetModalProps,
  "onDismiss" | "children"
> & {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  /** Array of action buttons rendered below children */
  actions?: CBottomModalAction[];
  /** When true the backdrop press and panning gestures are disabled */
  disableClose?: boolean;
  /** Render action buttons stacked vertically instead of side-by-side */
  columnActions?: boolean;
  /** Override the modal background colour */
  backgroundColor?: ColorValue;
  onClose?: BottomSheetModalProps["onDismiss"];
  onBackdropPress?: BottomSheetDefaultBackdropProps["onPress"];
};

// ─── Back-handler hook ────────────────────────────────────────────────────────

function useBottomSheetBackHandler(
  ref: React.RefObject<BottomSheetModal | null>,
) {
  const subscriptionRef = useRef<NativeEventSubscription | null>(null);

  const handleChange = useCallback<
    NonNullable<BottomSheetModalProps["onChange"]>
  >(
    (index, position, type) => {
      const visible = index >= 0;
      if (visible && !subscriptionRef.current) {
        subscriptionRef.current = BackHandler.addEventListener(
          "hardwareBackPress",
          () => {
            ref.current?.dismiss();
            return true;
          },
        );
      } else if (!visible) {
        subscriptionRef.current?.remove();
        subscriptionRef.current = null;
      }
      // noop – caller merges their own onChange on top
      void position;
      void type;
    },
    [ref],
  );

  return { handleChange };
}

// ─── Component ────────────────────────────────────────────────────────────────

export const CBottomModal = forwardRef<CBottomModal, CBottomModalProps>(
  function CBottomModal(
    {
      children,
      title,
      subtitle,
      actions,
      disableClose = false,
      columnActions = false,
      backgroundColor,
      onChange,
      onClose,
      onBackdropPress,
      handleIndicatorStyle,
      ...rest
    },
    ref,
  ) {
    const insets = useSafeAreaInsets();
    const { colors, borderRadius } = useTheme();

    // Cast ref to a real ref object for the back handler hook
    const sheetRef = ref as React.RefObject<BottomSheetModal>;
    const { handleChange } = useBottomSheetBackHandler(sheetRef);

    // 300 ms spring animation
    const animationConfigs = useMemo<BottomSheetModalProps["animationConfigs"]>(
      () => ({ duration: 300 }),
      [],
    );

    // Background override
    const backgroundStyle = useMemo<BottomSheetModalProps["backgroundStyle"]>(
      () =>
        backgroundColor
          ? { backgroundColor: backgroundColor as string }
          : { backgroundColor: colors.background },
      [backgroundColor, colors.background],
    );

    // Backdrop
    const renderBackdrop = useCallback<
      NonNullable<BottomSheetModalProps["backdropComponent"]>
    >(
      (props) => (
        <BottomSheetBackdrop
          {...props}
          opacity={0.5}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          pressBehavior={disableClose ? "none" : "close"}
          onPress={onBackdropPress}
        />
      ),
      [disableClose, onBackdropPress],
    );

    const dismiss = () => sheetRef?.current?.dismiss();

    const _onChange: BottomSheetModalProps["onChange"] = (
      index,
      position,
      type,
    ) => {
      handleChange(index, position, type);
      onChange?.(index, position, type);
    };

    return (
      <BottomSheetModal
        ref={ref}
        enableDynamicSizing
        enablePanDownToClose
        animateOnMount
        enableHandlePanningGesture={!disableClose}
        enableContentPanningGesture={!disableClose}
        index={0}
        animationConfigs={animationConfigs}
        backdropComponent={renderBackdrop}
        handleIndicatorStyle={[indicatorStyles.indicator, handleIndicatorStyle]}
        backgroundStyle={backgroundStyle}
        onChange={_onChange}
        onDismiss={onClose}
        {...rest}
      >
        <BottomSheetView>
          <CView pb={insets.bottom || Spacing.md}>
            {/* ── Header ─────────────────────────────────────────────────── */}
            {title && (
              <CView px={Spacing.lg} pt={Spacing.sm} pb={Spacing.md} gap={4}>
                <CText
                  type="subtitle"
                  weight="bold"
                  style={{ color: colors.text }}
                >
                  {title}
                </CText>
                {subtitle && (
                  <CText type="small" color="textSecondary">
                    {subtitle}
                  </CText>
                )}
              </CView>
            )}

            {/* ── Content ────────────────────────────────────────────────── */}
            {children}

            {/* ── Actions ────────────────────────────────────────────────── */}
            {actions && actions.length > 0 && (
              <CView
                row={!columnActions}
                col={columnActions}
                gap={Spacing.sm}
                px={Spacing.lg}
                pt={Spacing.md}
              >
                {actions.map((action, idx) => (
                  <CButton
                    key={`${action.text}-${idx}`}
                    label={action.text}
                    variant={
                      action.style === "cancel" ? "secondary" : "primary"
                    }
                    disabled={action.disabled}
                    testID={action.testID}
                    onPress={() => {
                      if (!action.disableDismiss) dismiss();
                      action.onPress?.();
                    }}
                    {...action.buttonProps}
                    style={[
                      !columnActions && { flex: 1 },
                      action.buttonProps?.style,
                    ]}
                  />
                ))}
              </CView>
            )}
          </CView>
        </BottomSheetView>
      </BottomSheetModal>
    );
  },
);

const indicatorStyles = StyleSheet.create({
  indicator: {
    width: 36,
    height: 4,
    borderRadius: 2,
  },
});
