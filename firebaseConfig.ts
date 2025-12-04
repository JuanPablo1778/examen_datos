// src/firebaseConfig.ts

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  // Los valores que obtuviste de la consola:
  apiKey: "AIzaSyA36l6xGDa_Gu6C_VGhgRGw3txpYGVg8",
  authDomain: "datos-personales-58f70.firebaseapp.com",
  projectId: "datos-personales-58f70",
  storageBucket: "datos-personales-58f70.appspot.com", // Usamos el formato appspot.com
  messagingSenderId: "337534799538",
  appId: "1:337534799538:web:86f827a71b68a92472f673",
  // El measurementId no es necesario para este proyecto básico, pero se puede dejar.
  // measurementId: "G-BM5JMJT920" 
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Inicializa Firestore
export const db = getFirestore(app);

// Inicializa Firebase Storage
export const storage = getStorage(app);