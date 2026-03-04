/**
 * Firebase Remote Config Service
 *
 * Usage:
 *   await initRemoteConfig();          // call once at startup
 *   const flag = getBooleanValue('feature_flag');
 *   const greeting = getStringValue('welcome_message');
 */

import {
  fetchAndActivate,
  getBoolean,
  getNumber,
  getString,
  getValue,
  setLogLevel,
} from "firebase/remote-config";

import { remoteConfig } from "@/config/firebase";

// ---------------------------------------------------------------------------
// Default values
// Add every key your app reads so the SDK has a fallback before the first
// successful fetch from the server.
// ---------------------------------------------------------------------------
export const REMOTE_CONFIG_DEFAULTS: Record<string, string | number | boolean> =
  {
    welcome_message: "Welcome to our app!",
    feature_new_ui: false,
    min_app_version: "1.0.0",
  };

// ---------------------------------------------------------------------------
// Initialise
// Call this once, as early as possible (e.g. in _layout.tsx).
// ---------------------------------------------------------------------------
export async function initRemoteConfig(): Promise<void> {
  // Minimum time (seconds) between successive fetches in production
  remoteConfig.settings.minimumFetchIntervalMillis = 3600 * 1000; // 1 hour

  // Shorter interval during development
  if (__DEV__) {
    remoteConfig.settings.minimumFetchIntervalMillis = 0;
    setLogLevel(remoteConfig, "debug");
  }

  remoteConfig.defaultConfig = REMOTE_CONFIG_DEFAULTS;

  try {
    await fetchAndActivate(remoteConfig);
    console.log("[RemoteConfig] Fetched and activated");
  } catch (err) {
    console.warn(
      "[RemoteConfig] Fetch failed, using cached / default values:",
      err,
    );
  }
}

// ---------------------------------------------------------------------------
// Typed getters
// ---------------------------------------------------------------------------
export function getStringValue(key: string): string {
  return getString(remoteConfig, key);
}

export function getBooleanValue(key: string): boolean {
  return getBoolean(remoteConfig, key);
}

export function getNumberValue(key: string): number {
  return getNumber(remoteConfig, key);
}

/** Returns the raw firebase.remoteConfig.Value object for advanced use. */
export function getRawValue(key: string) {
  return getValue(remoteConfig, key);
}
