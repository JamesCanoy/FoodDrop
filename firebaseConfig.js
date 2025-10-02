// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBAHWkAxqMKVwcn3qOc3jAdpUF4GEaqv_I",
  authDomain: "fooddrop-9132c.firebaseapp.com",
  projectId: "fooddrop-9132c",
  storageBucket: "fooddrop-9132c.firebasestorage.app",
  messagingSenderId: "736779950487",
  appId: "1:736779950487:web:ec0f8024376431cb0accd2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)