
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: 'konde-portfolio-k7kk0',
  appId: '1:604624712723:web:ae797f1e19a60ba0997be6',
  storageBucket: 'konde-portfolio-k7kk0.firebasestorage.app',
  apiKey: 'AIzaSyCE4FyGefkyw6I1qIgnRJmMy8GHpv_8Jv8',
  authDomain: 'konde-portfolio-k7kk0.firebaseapp.com',
  messagingSenderId: '604624712723',
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
