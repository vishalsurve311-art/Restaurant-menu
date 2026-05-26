import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCCDTBKShmEt6FJBYOPGfC3wGZP8j7Mh-U",
  authDomain: "swaad-n-sip.firebaseapp.com",
  projectId: "swaad-n-sip",
  storageBucket: "swaad-n-sip.firebasestorage.app",
  messagingSenderId: "464738020112",
  appId: "1:464738020112:web:88df94b8c1441dd46f1395"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
