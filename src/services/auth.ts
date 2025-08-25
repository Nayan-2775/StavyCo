"use client";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  type User,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import type { UserRole } from "@/hooks/use-auth";

export const createAccount = async (name: string, email: string, password: string, role: UserRole): Promise<User> => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  // In a real app, you would store the role in a database like Firestore.
  // For this prototype, we're embedding it in the display name for simulation.
  const displayName = role === 'host' ? `${name} (Host)` : name;
  await updateProfile(userCredential.user, { displayName: displayName });
  return userCredential.user;
};

export const loginWithEmail = async (email: string, password: string): Promise<User> => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

export const loginWithGoogle = async (): Promise<User> => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    return result.user;
};

export const logout = (): Promise<void> => {
  return signOut(auth);
};

export const onAuthUserChanged = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};
