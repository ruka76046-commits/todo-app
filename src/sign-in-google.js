import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  getAuth,
  signInWithPopup,
  signOut,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyBiPstj0TaNc7AF5fcnaNrDrI3LfxABwv8',
  authDomain: 'cloudcomputing9-b0451.firebaseapp.com',
  projectId: 'cloudcomputing9-b0451',
  storageBucket: 'cloudcomputing9-b0451.firebasestorage.app',
  messagingSenderId: '1039144511207',
  appId: '1:1039144511207:web:2d90a26227843b7d726442',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const signInButton = document.getElementById('sign-in-button');
const signOutButton = document.getElementById('sign-out-button');
const loggedOutArea = document.getElementById('logged-out-area');
const loggedInArea = document.getElementById('logged-in-area');
const userEmailSpan = document.getElementById('user-email');

// サインイン
if (signInButton) {
  signInButton.onclick = () => {
    signInWithPopup(auth, provider)
      .then(() => {
        console.log('サインイン成功');
      })
      .catch((error) => {
        console.error('エラー:', error.code);
      });
  };
}

// サインアウト
if (signOutButton) {
  signOutButton.onclick = () => {
    signOut(auth)
      .then(() => {
        console.log('サインアウト成功');
      })
      .catch((error) => {
        console.error(error);
      });
  };
}

// ログインの状態
onAuthStateChanged(auth, (user) => {
  if (user) {
    if (loggedOutArea) loggedOutArea.classList.add('hidden');
    if (loggedInArea) loggedInArea.classList.remove('hidden');
    if (userEmailSpan) userEmailSpan.textContent = user.email;
  } else {
    if (loggedOutArea) loggedOutArea.classList.remove('hidden');
    if (loggedInArea) loggedInArea.classList.add('hidden');
    if (userEmailSpan) userEmailSpan.textContent = '';
  }
});
