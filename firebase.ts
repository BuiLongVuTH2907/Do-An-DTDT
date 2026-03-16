import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDTOfWBXGns1nWFEr22ZKUyUk0gY0ZpvDU",
  authDomain: "vanitas-55df6.firebaseapp.com",
  projectId: "vanitas-55df6",
  storageBucket: "vanitas-55df6.firebasestorage.app",
  messagingSenderId: "820238416006",
  appId: "1:820238416006:web:0062f52b508b7c4e70f907",
  measurementId: "G-F5F6SP19KK",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
