// firebaseConfig.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { collection, getFirestore } from "firebase/firestore";

// Config
const firebaseConfig = {
  apiKey: "AIzaSyCNmrmgREjjn2dOd9cL-wGF4g4IsftPd3s",
  authDomain: "classprez-582a1.firebaseapp.com",
  projectId: "classprez-582a1",
  storageBucket: "classprez-582a1.firebasestorage.app",
  messagingSenderId: "438516047786",
  appId: "1:438516047786:web:4d74be9f4f4e63d727d5d3",
  measurementId: "G-BDX6LK2XE0"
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
