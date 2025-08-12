import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAYkDD0HEjqy5ecwKf-5atwhzUesgHAnss",
  authDomain: "project-26490.firebaseapp.com",
  projectId: "project-26490",
  storageBucket: "project-26490.firebasestorage.app",
  messagingSenderId: "872576361695",
  appId: "1:872576361695:web:6f157d90cd7d81f124356a",
  measurementId: "G-6YP8VHN09B"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };