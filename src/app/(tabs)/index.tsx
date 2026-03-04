import * as Device from "expo-device";
import { Platform, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AnimatedIcon } from "@/components/animated-icon";
import { CText, CView } from "@/components/core";
import { HintRow } from "@/components/hint-row";
import { WebBadge } from "@/components/web-badge";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";

function getDevMenuHint() {
  if (Platform.OS === "web") {
    return <CText type="small">use browser devtools</CText>;
  }
  if (Device.isDevice) {
    return (
      <CText type="small">
        shake device or press <CText type="code">m</CText> in terminal
      </CText>
    );
  }
  const shortcut = Platform.OS === "android" ? "cmd+m (or ctrl+m)" : "cmd+d";
  return (
    <CText type="small">
      press <CText type="code">{shortcut}</CText>
    </CText>
  );
}

export default function HomeScreen() {
  return (
    <CView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <CView style={styles.heroSection}>
          <AnimatedIcon />
          <CText type="title" style={styles.title}>
            Welcome to&nbsp;Expo
          </CText>
        </CView>

        <CText type="code" style={styles.code}>
          get started
        </CText>

        <CView type="backgroundElement" style={styles.stepContainer}>
          <HintRow
            title="Try editing"
            hint={<CText type="code">src/app/index.tsx</CText>}
          />
          <HintRow title="Dev tools" hint={getDevMenuHint()} />
          <HintRow
            title="Fresh start"
            hint={<CText type="code">npm run reset-project</CText>}
          />
        </CView>

        {Platform.OS === "web" && <WebBadge />}
      </SafeAreaView>
    </CView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: "center",
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: "center",
  },
  code: {
    textTransform: "uppercase",
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: "stretch",
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
