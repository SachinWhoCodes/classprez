import AsyncStorage from '@react-native-async-storage/async-storage';
import dayjs from "dayjs";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { doc, getDoc, onSnapshot, setDoc, updateDoc } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebaseConfig";

// Create context
export const AuthContext = createContext();

// Provider component
export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setAuthenticated] = useState(undefined);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        const uid = fbUser.uid;
        const userRef = doc(db, "users", uid);

        // Listen to user doc in real time
        const unsubUser = onSnapshot(userRef, async (snap) => {
          if (!snap.exists()) {
            // Create a default user doc if missing
            const newUserData = {
              email: fbUser.email || null,
              username: fbUser.displayName || null,
              isPremium: false,
              premiumExpiry: null,
              createdAt: new Date(),
              userId: uid
            };
            await setDoc(userRef, newUserData);
            setUser(newUserData);
            setAuthenticated(true);
            return;
          }

          const data = snap.data();

          // Check for premium expiry
          if (data.isPremium && data.premiumExpiry) {
            const expired = dayjs().isAfter(dayjs(data.premiumExpiry));
            if (expired) {
              // Downgrade in Firestore
              await updateDoc(userRef, { isPremium: false, premiumExpiry: null });
              setUser({ ...data, isPremium: false, premiumExpiry: null });
              setAuthenticated(true);
              return;
            }
          }

          setUser(data);
          await AsyncStorage.setItem('userData', JSON.stringify(data));
          setAuthenticated(true);
        });

        return () => unsubUser();
      } else {
        setUser(null);
        setAuthenticated(false);
      }
    });

    return unsubAuth;
  }, []);

  // Login function
  const login = async (email, password) => {
    try {
      const response = await signInWithEmailAndPassword(auth, email, password);
      const uid = response.user.uid;

      const userDataDoc = await getDoc(doc(db, "users", uid));
      if (userDataDoc.exists()) {
        const userData = userDataDoc.data();
        await AsyncStorage.setItem('userData', JSON.stringify(userData));
        setUser(userData);
      } else {
        setUser(response.user);
      }

      setAuthenticated(true);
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
        isPremium: false,
        premiumExpiry: null,
        createdAt: new Date()
      };
      setUser(userData);

      await setDoc(doc(db, "users", response.user.uid), userData);
      await AsyncStorage.setItem('userData', JSON.stringify(userData));

      return { success: true, data: response.user };
    } catch (e) {
      return { success: false, msg: e.message };
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, register, logout }}>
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
