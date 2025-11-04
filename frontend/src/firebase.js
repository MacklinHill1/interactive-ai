import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAa9dJIA4JV0PSVxZpmzSgOBSI8Pn47dzA",
  authDomain: "interactive-ai-ba6ba.firebaseapp.com",
  projectId: "interactive-ai-ba6ba",
  storageBucket: "interactive-ai-ba6ba.firebasestorage.app",
  messagingSenderId: "371319740665",
  appId: "1:371319740665:web:5eb1911cee02db8734ea28",
  measurementId: "G-QJW89T96QB"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);