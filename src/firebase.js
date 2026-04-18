import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA9B4Vvg7cM2qonOhYFE9f4s6IcEJKUUCY",
  authDomain: "canteenhub-aaf27.firebaseapp.com",
  databaseURL: "https://canteenhub-aaf27-default-rtdb.firebaseio.com/",
  projectId: "canteenhub-aaf27",
  storageBucket: "canteenhub-aaf27.firebasestorage.app",
  messagingSenderId: "898597734984",
  appId: "1:898597734984:web:aef46ec4f4e3edb6a3267d"
};

const app = initializeApp(firebaseConfig);

// ✅ MUST BE THERE
export const db = getDatabase(app);