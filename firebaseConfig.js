// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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
const analytics = getAnalytics(app);