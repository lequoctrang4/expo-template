import { Image } from "expo-image";
import { SymbolView } from "expo-symbols";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CCollapsible, CText, CView } from "@/components/core";
import { ExternalLink } from "@/components/external-link";
import { WebBadge } from "@/components/web-badge";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function TabTwoScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();
  const colors = theme.colors;

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: colors.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}
    >
      <CView style={styles.container}>
        <CView style={styles.titleContainer}>
          <CText type="subtitle">Explore</CText>
          <CText style={styles.centerText} themeColor="textSecondary">
            This starter app includes example{"\n"}code to help you get started.
          </CText>

          <ExternalLink href="https://docs.expo.dev" asChild>
            <Pressable style={({ pressed }) => pressed && styles.pressed}>
              <CView type="backgroundElement" style={styles.linkButton}>
                <CText type="link">Expo documentation</CText>
                <SymbolView
                  tintColor={colors.text}
                  name={{
                    ios: "arrow.up.right.square",
                    android: "link",
                    web: "link",
                  }}
                  size={12}
                />
              </CView>
            </Pressable>
          </ExternalLink>
        </CView>

        <CView style={styles.sectionsWrapper}>
          <CCollapsible title="File-based routing">
            <CText type="small">
              This app has two screens:{" "}
              <CText type="code">src/app/index.tsx</CText> and{" "}
              <CText type="code">src/app/explore.tsx</CText>
            </CText>
            <CText type="small">
              The layout file in <CText type="code">src/app/_layout.tsx</CText>{" "}
              sets up the tab navigator.
            </CText>
            <ExternalLink href="https://docs.expo.dev/router/introduction">
              <CText type="linkPrimary">Learn more</CText>
            </ExternalLink>
          </CCollapsible>

          <CCollapsible title="Android, iOS, and web support">
            <CView type="backgroundElement" style={styles.collapsibleContent}>
              <CText type="small">
                You can open this project on Android, iOS, and the web. To open
                the web version, press <CText type="smallBold">w</CText> in the
                terminal running this project.
              </CText>
              <Image
                source={require("@/assets/images/tutorial-web.png")}
                style={styles.imageTutorial}
              />
            </CView>
          </CCollapsible>

          <CCollapsible title="Images">
            <CText type="small">
              For static images, you can use the <CText type="code">@2x</CText>{" "}
              and <CText type="code">@3x</CText> suffixes to provide files for
              different screen densities.
            </CText>
            <Image
              source={require("@/assets/images/react-logo.png")}
              style={styles.imageReact}
            />
            <ExternalLink href="https://reactnative.dev/docs/images">
              <CText type="linkPrimary">Learn more</CText>
            </ExternalLink>
          </CCollapsible>

          <CCollapsible title="Light and dark mode components">
            <CText type="small">
              This template has light and dark mode support. The{" "}
              <CText type="code">useColorScheme()</CText> hook lets you inspect
              what the user&apos;s current color scheme is, and so you can
              adjust UI colors accordingly.
            </CText>
            <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
              <CText type="linkPrimary">Learn more</CText>
            </ExternalLink>
          </CCollapsible>

          <CCollapsible title="Animations">
            <CText type="small">
              This template includes an example of an animated component. The{" "}
              <CText type="code">src/components/core/c-collapsible.tsx</CText>{" "}
              component uses the powerful{" "}
              <CText type="code">react-native-reanimated</CText> library to
              animate opening this hint.
            </CText>
          </CCollapsible>
        </CView>
        {Platform.OS === "web" && <WebBadge />}
      </CView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
  },
  titleContainer: {
    gap: Spacing.three,
    alignItems: "center",
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  centerText: {
    textAlign: "center",
  },
  pressed: {
    opacity: 0.7,
  },
  linkButton: {
    flexDirection: "row",
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
    justifyContent: "center",
    gap: Spacing.one,
    alignItems: "center",
  },
  sectionsWrapper: {
    gap: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  collapsibleContent: {
    alignItems: "center",
  },
  imageTutorial: {
    width: "100%",
    aspectRatio: 296 / 171,
    borderRadius: Spacing.three,
    marginTop: Spacing.two,
  },
  imageReact: {
    width: 100,
    height: 100,
    alignSelf: "center",
  },
});
