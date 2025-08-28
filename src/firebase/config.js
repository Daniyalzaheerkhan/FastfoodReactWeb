// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBzdpluVvxFGnX53oeN8_0mxwSZHBbi0j8",
  authDomain: "fastfood-management.firebaseapp.com",
  projectId: "fastfood-management",
  storageBucket: "fastfood-management.firebasestorage.app",
  messagingSenderId: "31196983235",
  appId: "1:31196983235:web:05041794203eb7d1f89776",
  measurementId: "G-D3HD9MEJTL"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;