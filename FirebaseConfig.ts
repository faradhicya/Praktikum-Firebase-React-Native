
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  Auth,
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

// konfigurasi firebase
const firebaseConfig = {
  apiKey: "AIzaSyAv5UO_JVhF9UaEU6MmpxSAFpZyh2iuftY",
  authDomain: "thefirebaseapp-9f774.firebaseapp.com",
  projectId: "thefirebaseapp-9f774",
  storageBucket: "thefirebaseapp-9f774.firebasestorage.app",
  messagingSenderId: "25134394349",
  appId: "1:25134394349:web:7beb40d5e372d766a255e4",
};

// Inisialisasi Firebase (mencegah duplikasi app saat Fast Refresh)
const FIREBASE_APP =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

/**
 * Inisialisasi Firebase Auth dengan persistence AsyncStorage untuk React Native,
 * dan fallback ke getAuth jika instance sudah ada (mis. saat Fast Refresh).
 */
function createFirebaseAuth(): Auth {
  try {
    return initializeAuth(FIREBASE_APP, {
      persistence: getReactNativePersistence(ReactNativeAsyncStorage),
    });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "auth/already-initialized"
    ) {
      return getAuth(FIREBASE_APP);
    }
    throw error;
  }
}

// Inisialisasi Firebase Autentikasi
export const FIREBASE_AUTH: Auth = createFirebaseAuth();

// Inisialisasi Firestore
export const FIRESTORE_DB = getFirestore(FIREBASE_APP);
