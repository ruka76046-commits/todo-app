import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBiPstj0TaNc7AF5fcnaNrDrI3LfxABwv8',
  authDomain: 'cloudcomputing9-b0451.firebaseapp.com',
  projectId: 'cloudcomputing9-b0451',
  storageBucket: 'cloudcomputing9-b0451.firebasestorage.app',
  messagingSenderId: '1039144511207',
  appId: '1:1039144511207:web:2d90a26227843b7d726442',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
