import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCZbFaqzmaWvlKenwsiKcKiKNWTRhsf09s",
  authDomain: "seva-sms.firebaseapp.com",
  databaseURL: "https://seva-sms-default-rtdb.firebaseio.com",
  projectId: "seva-sms",
  storageBucket: "seva-sms.firebasestorage.app",
  messagingSenderId: "687331074154",
  appId: "1:687331074154:web:2af5da850dcfe2767d2a13",
  measurementId: "G-D6E5CRC88J"
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getDatabase(app);
