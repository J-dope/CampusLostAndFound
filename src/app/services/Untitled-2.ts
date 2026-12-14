// src/app/config/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAXzKc8mRgL3tuD7nrVdyqd7oNW9I0E6YQ",
  authDomain: "campuslostandfound-bd4ca.firebaseapp.com",
  projectId: "campuslostandfound-bd4ca",
  storageBucket: "campuslostandfound-bd4ca.firebasestorage.app",
  messagingSenderId: "582713589980",
  appId: "1:582713589980:web:2f4695a6f5e604d14c3419",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export Cloud Firestore Database instance
export const db = getFirestore(app);