import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBPGKiBdCQ7yBy-UO0nxUMxAhg1zCtmf9Q",
  authDomain: "chatapp-75f7d.firebaseapp.com",
  projectId: "chatapp-75f7d",
  storageBucket: "chatapp-75f7d.appspot.com",
  messagingSenderId: "1017985345321",
  appId: "1:1017985345321:web:f2dbf9318182622599b938",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const storage = getStorage();
export const db = getFirestore();

//
// ;
