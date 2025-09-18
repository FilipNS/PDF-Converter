// src/firebase/config.ts
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, OAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "tvoj_api_key",
  authDomain: "tvoj-projekat.firebaseapp.com",
  projectId: "tvoj-projekat",
  storageBucket: "tvoj-projekat.appspot.com",
  messagingSenderId: "xxx",
  appId: "xxx",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Google i Apple provideri
export const googleProvider = new GoogleAuthProvider();
export const appleProvider = new OAuthProvider("apple.com");
