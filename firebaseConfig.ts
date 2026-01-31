import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA5BTOxPvzUvDYGwFlj9EomH4w3eTyuPS0",
  authDomain: "smartlaundry-65c09.firebaseapp.com",
  projectId: "smartlaundry-65c09",
  storageBucket: "smartlaundry-65c09.firebasestorage.app",
  messagingSenderId: "839466735809",
  appId: "1:839466735809:web:948590b845a4225c8b1c40",
  measurementId: "G-F4H1YGV5RJ",
  // URL Standard per server US-Central1 (corretto per la tua selezione)
  databaseURL: "https://smartlaundry-65c09-default-rtdb.firebaseio.com"
};

// Inizializza Firebase
let app;
let db: any;

try {
  app = initializeApp(firebaseConfig);
  db = getDatabase(app);
} catch (error) {
  console.error("ERRORE FIREBASE: Qualcosa non va nella configurazione.", error);
}

export { db };