import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Suas credenciais oficiais e reais atualizadas
const firebaseConfig = {
  apiKey: "AIzaSyBBsN0AFUUe1_FezMu49zYaaSG4d1BDI2Y",
  authDomain: "marketplacefood-da9c1.firebaseapp.com",
  projectId: "marketplacefood-da9c1",
  storageBucket: "marketplacefood-da9c1.firebasestorage.app",
  messagingSenderId: "1030911257660",
  appId: "1:1030911257660:web:ad2de03901468d137ce739",
  measurementId: "G-VW3JYP9R5K"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Inicializa e exporta os recursos exigidos pelas telas
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
