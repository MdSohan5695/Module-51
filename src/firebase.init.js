// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBWqkigVnqitFyjZ-B90j8ByuwaShPw7ts",
  authDomain: "module-51-8e7d3.firebaseapp.com",
  projectId: "module-51-8e7d3",
  storageBucket: "module-51-8e7d3.firebasestorage.app",
  messagingSenderId: "1084247533292",
  appId: "1:1084247533292:web:6ab3192965fcd2d9b227c9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);