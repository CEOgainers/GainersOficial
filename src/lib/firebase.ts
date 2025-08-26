
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBqTlDDxeyawj6PgNzvXa3zP_VI1dXMfVU",
  authDomain: "gainers-future-01.firebaseapp.com",
  projectId: "gainers-future-01",
  storageBucket: "gainers-future-01.appspot.com",
  messagingSenderId: "523385472519",
  appId: "1:523385472519:web:8d67cddcfda08362200ca2",
  measurementId: "G-L9TEEWD46W"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
