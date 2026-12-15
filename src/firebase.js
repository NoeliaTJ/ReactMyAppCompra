// Importo solo lo que necesito de Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Leo las credenciales del archivo .env (Vite las expone con el prefijo VITE_)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Inicializo Firebase y obtengo Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Exporto la base de datos
export default db;

