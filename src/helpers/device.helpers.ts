/**
 * DeviceHelper  –  static helpers for device info
 *
 * Uses expo-device and expo-constants (already installed) instead of
 * react-native-device-info — no extra native setup needed.
 *
 * Usage:
 *   DeviceHelper.isIos          // true / false
 *   DeviceHelper.WINDOW.WIDTH   // screen width in pts
 *   DeviceHelper.getDeviceInfo()
 */
import Constants from "expo-constants";
import * as Device from "expo-device";
import { Dimensions, Platform } from "react-native";

const { width, height } = Dimensions.get("window");
const BASE_WIDTH = 390; // iPhone 14 Pro / design baseline

export class DeviceHelper {
  // ─── Screen ─────────────────────────────────────────────────────────────────
  static WINDOW = {
    WIDTH: width,
    HEIGHT: height,
  } as const;

  /** Scale factor vs. the 390 pt baseline width (useful for responsive sizing) */
  static WIDTH_RATIO = width / BASE_WIDTH;

  // ─── Platform ────────────────────────────────────────────────────────────────
  static isAndroid = Platform.OS === "android";
  static isIos = Platform.OS === "ios";
  static isWeb = Platform.OS === "web";

  // ─── Device info ─────────────────────────────────────────────────────────────

  /**
   * Returns a snapshot of key device properties.
   * All values come from expo-device / expo-constants — synchronous.
   */
  static getDeviceInfo = () => {
    try {
      return {
        /** Readable OS version, e.g. "17.4" */
        systemVersion: Device.osVersion ?? "unknown",
        /** App version from app.json / app.config.ts, e.g. "1.0.0" */
        appVersion:
          Constants.expoConfig?.version ??
          Constants.manifest2?.runtimeVersion ??
          "unknown",
        /** iOS build number / Android version code */
        buildNumber:
          (Constants.expoConfig?.ios?.buildNumber ??
            String(Constants.expoConfig?.android?.versionCode)) ||
          "unknown",
        /** Device brand, e.g. "Apple" */
        brand: Device.brand ?? "unknown",
        /** Model name, e.g. "iPhone 15 Pro" */
        model: Device.modelName ?? "unknown",
        /** true if running on a tablet */
        isTablet: Device.deviceType === Device.DeviceType.TABLET,
        /** "ios" | "android" | "web" */
        baseOs: Platform.OS,
      };
    } catch {
      return null;
    }
  };

  /**
   * Returns the Expo installation ID.
   * Not a permanent hardware ID — resets on reinstall.
   * Use only for analytics session correlation, NOT for auth.
   */
  static getInstallationId = (): string | null => {
    return Constants.sessionId ?? null;
  };

  /**
   * True when the app is running on a real physical device
   * (not a simulator / emulator).
   */
  static isPhysicalDevice = Device.isDevice;
}
