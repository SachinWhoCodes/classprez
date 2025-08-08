import { collection, onSnapshot } from "firebase/firestore";
import React, { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebaseConfig";

const SubjectContext = createContext({ subjects: [] });

export const SubjectProvider = ({ children }) => {
  const [subjects, setSubjects] = useState([]);

  

  useEffect(() => {
    if (!auth.currentUser) return;

    const subjectsRef = collection(db, 'users', auth.currentUser.uid, 'subjects');
    const unsub = onSnapshot(subjectsRef, (snap) => {
        const arr = [];
        snap.forEach(doc => arr.push({ id: doc.id, ...doc.data() }));
        setSubjects(arr);
    });

    return unsub;
  }, []);

  return (
    <SubjectContext.Provider value={{ subjects }}>
      {children}
    </SubjectContext.Provider>
  );
};

export const useSubjects = () => useContext(SubjectContext);