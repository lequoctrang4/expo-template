import { Spacing } from "@/constants/theme";
import React, { memo } from "react";
import { StyleSheet } from "react-native";
import {
  KeyboardStickyView,
  useReanimatedKeyboardAnimation,
} from "react-native-keyboard-controller";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CView, CViewProps } from "./c-view";

const AnimatedCView = Animated.createAnimatedComponent(CView);

export const CKeyboardStickyView: React.FC<CViewProps> = memo(
  ({ style, children, ...props }) => {
    const { progress } = useReanimatedKeyboardAnimation();
    const insets = useSafeAreaInsets();

    const animatedStyle = useAnimatedStyle(() => {
      return {
        paddingBottom:
          progress.value <= 0 ? insets.bottom || Spacing[16] : Spacing[16],
      };
    });

    return (
      <KeyboardStickyView>
        <AnimatedCView
          style={[animatedStyle, StyleSheet.flatten(style)]}
          px={Spacing[16]}
          pt={Spacing[16]}
          bg={"background"}
          {...props}
        >
          {children}
        </AnimatedCView>
      </KeyboardStickyView>
    );
  },
);
