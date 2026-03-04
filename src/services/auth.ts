/**
 * Firebase Auth Service
 *
 * Covers:
 *  - Email / password sign-up & sign-in
 *  - Sign-out
 *  - Password reset e-mail
 *  - Observing the current auth state
 */

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
  UserCredential,
} from "firebase/auth";

import { auth } from "@/config/firebase";

// ---------------------------------------------------------------------------
// Sign up
// ---------------------------------------------------------------------------
export async function signUp(
  email: string,
  password: string,
  displayName?: string,
): Promise<UserCredential> {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );
  if (displayName) {
    await updateProfile(credential.user, { displayName });
  }
  return credential;
}

// ---------------------------------------------------------------------------
// Sign in
// ---------------------------------------------------------------------------
export async function signIn(
  email: string,
  password: string,
): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password);
}

// ---------------------------------------------------------------------------
// Sign out
// ---------------------------------------------------------------------------
export async function logOut(): Promise<void> {
  return signOut(auth);
}

// ---------------------------------------------------------------------------
// Password reset
// ---------------------------------------------------------------------------
export async function resetPassword(email: string): Promise<void> {
  return sendPasswordResetEmail(auth, email);
}

// ---------------------------------------------------------------------------
// Auth state listener
// Returns an unsubscribe function – call it when the component unmounts.
// ---------------------------------------------------------------------------
export function subscribeToAuthState(
  callback: (user: User | null) => void,
): () => void {
  return onAuthStateChanged(auth, callback);
}

// ---------------------------------------------------------------------------
// Convenience getter
// ---------------------------------------------------------------------------
export function getCurrentUser(): User | null {
  return auth.currentUser;
}
