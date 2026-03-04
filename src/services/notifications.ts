/**
 * Push Notifications Service  (expo-notifications + FCM)
 *
 * Usage:
 *   await initNotifications();   // call once at startup, handles permissions
 *   const token = await getExpoPushToken();
 *   setNotificationHandler();    // customise foreground presentation
 */

import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// ---------------------------------------------------------------------------
// Foreground presentation options
// Call this before anything else so in-app notifications are shown correctly.
// ---------------------------------------------------------------------------
export function setNotificationHandler(): void {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

// ---------------------------------------------------------------------------
// Request permissions (iOS asks, Android 13+ asks)
// ---------------------------------------------------------------------------
async function requestPermissions(): Promise<boolean> {
  if (!Device.isDevice) {
    console.warn(
      "[Notifications] Push notifications require a physical device.",
    );
    return false;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== "granted") {
    console.warn("[Notifications] Permission not granted.");
    return false;
  }

  return true;
}

// ---------------------------------------------------------------------------
// Android channel setup (required for Android 8+)
// ---------------------------------------------------------------------------
async function setupAndroidChannel(): Promise<void> {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }
}

// ---------------------------------------------------------------------------
// Get the Expo Push Token (used to send notifications via Expo's service)
// ---------------------------------------------------------------------------
export async function getExpoPushToken(): Promise<string | null> {
  const granted = await requestPermissions();
  if (!granted) return null;

  await setupAndroidChannel();

  const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId;

  if (!projectId) {
    console.warn(
      "[Notifications] No EAS projectId found. Add it to app.json under expo.extra.eas.projectId",
    );
  }

  const token = await Notifications.getExpoPushTokenAsync({
    projectId,
  });

  console.log("[Notifications] Expo push token:", token.data);
  return token.data;
}

// ---------------------------------------------------------------------------
// Full initialisation helper
// ---------------------------------------------------------------------------
export async function initNotifications(): Promise<string | null> {
  setNotificationHandler();
  return getExpoPushToken();
}

// ---------------------------------------------------------------------------
// Listeners
// Call addNotificationReceivedListener to react to foreground notifications.
// Call addNotificationResponseReceivedListener to handle tap on a notification.
// Both return a subscription – remove it on unmount.
// ---------------------------------------------------------------------------
export function addForegroundListener(
  handler: (notification: Notifications.Notification) => void,
): Notifications.EventSubscription {
  return Notifications.addNotificationReceivedListener(handler);
}

export function addResponseListener(
  handler: (response: Notifications.NotificationResponse) => void,
): Notifications.EventSubscription {
  return Notifications.addNotificationResponseReceivedListener(handler);
}

// ---------------------------------------------------------------------------
// Schedule a local notification (useful for testing without a server)
// ---------------------------------------------------------------------------
export async function scheduleLocalNotification(
  title: string,
  body: string,
  delaySeconds = 1,
): Promise<string> {
  return Notifications.scheduleNotificationAsync({
    content: { title, body, sound: true },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: delaySeconds,
    },
  });
}
