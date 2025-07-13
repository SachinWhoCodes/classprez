// firebaseConfig.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth/react-native";
import { collection, getFirestore } from "firebase/firestore";

// Config
const firebaseConfig = {
  apiKey: "AIzaSyCjguBR4Itr33E6YKQxGP6fwwPXvxiDf1U",
  authDomain: "kankane-karera.firebaseapp.com",
  projectId: "kankane-karera",
  storageBucket: "kankane-karera.appspot.com",
  messagingSenderId: "671628820421",
  appId: "1:671628820421:web:8b166073ac577d4f1c55ac",
  measurementId: "G-0W7TM91658"
};

const app = initializeApp(firebaseConfig);

// ✅ Set persistent auth using async storage
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);

// Firestore references
export const usersRef = collection(db, "users");
export const bookingsRef = collection(db, "bookings");
export const roomsRef = collection(db, "rooms");
export const reviewsRef = collection(db, "reviews");
