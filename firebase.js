// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCuKGAcnK2xvdP-cVLCojcYKC3ZNaOpemg",
  authDomain: "dynamic-image-slider.firebaseapp.com",
  projectId: "dynamic-image-slider",
  storageBucket: "dynamic-image-slider.firebasestorage.app",
  messagingSenderId: "150038357434",
  appId: "1:150038357434:web:c79a9fc52dccaac0a22983"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, getDocs };