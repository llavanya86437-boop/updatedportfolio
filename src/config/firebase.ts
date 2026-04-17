import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBmg-IpNInEM73D4REUtOtlYrsjZwOnm4k",
  authDomain: "portfolio-d81e5.firebaseapp.com",
  databaseURL: "https://portfolio-d81e5-default-rtdb.firebaseio.com/",
  projectId: "portfolio-d81e5",
  storageBucket: "portfolio-d81e5.firebasestorage.app",
  messagingSenderId: "1042882444506",
  appId: "1:1042882444506:web:f1e70b021cbcc0d564f9e3",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
