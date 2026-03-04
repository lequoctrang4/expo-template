import { FirebaseApp, getApp, getApps, initializeApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import { getRemoteConfig, RemoteConfig } from "firebase/remote-config";

// ---------------------------------------------------------------------------
// Replace these values with your project's Firebase config.
// Get them from the Firebase Console → Project Settings → Your Apps → SDK setup
// ---------------------------------------------------------------------------
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Prevent re-initialising the app on fast-refresh (dev) or SSR
const app: FirebaseApp =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Singleton service references
const auth: Auth = getAuth(app);

const remoteConfig: RemoteConfig = getRemoteConfig(app);

export { app, auth, remoteConfig };
