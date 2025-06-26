import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { collection, getFirestore } from "firebase/firestore";
// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyASq9aeOF0Bzp3e0GHPka-0ZN8rnx1ippM",
  authDomain: "kankane-hotel.firebaseapp.com",
  projectId: "kankane-hotel",
  storageBucket: "kankane-hotel.firebasestorage.app",
  messagingSenderId: "199889501811",
  appId: "1:199889501811:web:472f382aaa5fd05b757406",
  measurementId: "G-5C18CLRGWZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

// Firestore references (optional, for convenience)
export const usersRef = collection(db, "users");
export const bookingsRef = collection(db, "bookings");
export const roomsRef = collection(db, "rooms");
export const reviewsRef = collection(db, "reviews");