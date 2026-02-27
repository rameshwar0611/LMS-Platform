import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "l-m-s-70d33.firebaseapp.com",
  projectId: "l-m-s-70d33",
  storageBucket: "l-m-s-70d33.firebasestorage.app",
  messagingSenderId: "343255544996",
  appId: "1:343255544996:web:6b601103ce06cb86892231",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { auth, provider };
