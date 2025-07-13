import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  PhoneAuthProvider,
  signInWithCredential,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebaseConfig";

// Create context
export const AuthContext = createContext();

// Provider component
export const AuthContextProvider = ({ children }) => {

  

  const [user, setUser] = useState(null);
  const [isAuthenticated, setAuthenticated] = useState(undefined);


  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setAuthenticated(true);
        setUser(user);
      } else {
        setAuthenticated(false);
        setUser(null);
      }
    });
    return unsub;
  }, []);

  // Login function
  const login = async (email, password) => {
    try {
      const response = await signInWithEmailAndPassword(auth, email, password);

      const userDataFromLogin = await getDoc(doc(db, "users", response.user.uid));

      if (userDataFromLogin.exists()) {
        const userData = userDataFromLogin.data();
        await AsyncStorage.setItem('userData', JSON.stringify(userData));
      }

      return { success: true };
    } catch (e) {
      return { success: false, msg: e.message };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await signOut(auth);

      await AsyncStorage.removeItem('userData');

      return { success: true };
    } catch (e) {
      return { success: false, msg: e.message };
    }
  };

  // Register function
  const register = async (username, email, phone, password) => {
    try {
      const response = await createUserWithEmailAndPassword(auth, email, password);

      const userData = {
        username,
        email,
        phone,
        userId: response.user.uid,
      };

      await setDoc(doc(db, "users", response.user.uid), userData);
      // Store user data in AsyncStorage
      await AsyncStorage.setItem('userData', JSON.stringify(userData));

      return { success: true, data: response.user };
    } catch (e) {
      return { success: false, msg: e.message };
    }
  };

  const sendOtp = async (phoneNumber) => {
    console.log("Sending OTP to:", phoneNumber);
    try {
      const phoneProvider = new PhoneAuthProvider(auth);
      console.log("phoneProvider passed");
      const verificationId = await phoneProvider.verifyPhoneNumber(phoneNumber);
      console.log("Verification ID:", verificationId);
      return { success: true, verificationId };
    } catch (error) {
      return { success: false, msg: error.message };
    }
  };


  const verifyOtp = async (verificationId, code) => {
    try {
      const credential = PhoneAuthProvider.credential(verificationId, code);
      const result = await signInWithCredential(auth, credential);
      return { success: true, phoneUser: result.user };
    } catch (error) {
      return { success: false, msg: error.message };
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, register, logout, sendOtp, verifyOtp }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used within an AuthContextProvider");
  }
  return value;
};