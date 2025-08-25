// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "staysavvy-ljidy",
  appId: "1:734240275171:web:6ede4e527f322cdae963d6",
  storageBucket: "staysavvy-ljidy.firebasestorage.app",
  apiKey: "AIzaSyBX-qzQgZCXaab81ZOUg4xeFiRh9Ctf6oo",
  authDomain: "staysavvy-ljidy.firebaseapp.com",
  messagingSenderId: "734240275171",
};

// Initialize Firebase for SSR and SSG
// On the client side, this will prevent re-initialization on every render.
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
