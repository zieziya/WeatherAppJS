import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDVDtYgoES6LgfCxx_AtvSlrWD1tyQRkAE",
  authDomain: "weatherapp-43711.firebaseapp.com",
  projectId: "weatherapp-43711",
  storageBucket: "weatherapp-43711.firebasestorage.app",
  messagingSenderId: "202118886855",
  appId: "1:202118886855:web:1af0f735fcc5701b0b95e2",
  measurementId: "G-X446Q5V90L"
};

const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const db = getFirestore(app); 