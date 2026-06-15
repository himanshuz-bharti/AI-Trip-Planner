// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDEdb6noAj7UcQlKJXmpxNfa0WWpcO8dOc",
  authDomain: "ai-trip-planner-1a2f9.firebaseapp.com",
  projectId: "ai-trip-planner-1a2f9",
  storageBucket: "ai-trip-planner-1a2f9.firebasestorage.app",
  messagingSenderId: "21062180329",
  appId: "1:21062180329:web:79a9165760f7d80b893f78",
  measurementId: "G-P1FEBYVGSE"
};

export const app = initializeApp(firebaseConfig);
export const db=getFirestore(app);