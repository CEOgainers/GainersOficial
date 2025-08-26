import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: "gainers-future-tjuop",
  appId: "1:612923681893:web:b523da3663442e078cea8c",
  storageBucket: "gainers-future-tjuop.firebasestorage.app",
  apiKey: "AIzaSyDVdooM_qoIBEh-qqPGGmPniQn432erb_w",
  authDomain: "gainers-future-tjuop.firebaseapp.com",
  messagingSenderId: "612923681893",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
