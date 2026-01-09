import {getAuth, GoogleAuthProvider} from "firebase/auth"
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "loginonecart-ac2df.firebaseapp.com",
  projectId: "loginonecart-ac2df",
  storageBucket: "loginonecart-ac2df.firebasestorage.app",
  messagingSenderId: "796886154192",
  appId: "1:796886154192:web:c0ccb4dcf467fe100ad7d5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export {auth,provider}