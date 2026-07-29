import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB8dHDugvH0l2D6jQ4_ZPhiWwOBNCSaRuE",
  authDomain: "ruralfarm-2f310.firebaseapp.com",
  projectId: "ruralfarm-2f310",
  storageBucket: "ruralfarm-2f310.firebasestorage.app",
  messagingSenderId: "810053240861",
  appId: "1:810053240861:web:38a74163690e91779d9ef4"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);