import './style.css';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase.js';

const formSignOut = document.getElementById('form-sign-out');
const userEmailInput = document.getElementById('user-email');

if (formSignOut) {
  formSignOut.onsubmit = (event) => {
    event.preventDefault();
    signOut(auth);
  };
}

onAuthStateChanged(auth, (user) => {
  if (user != null) {
    if (userEmailInput) userEmailInput.value = user.email;
  } else {
    window.location.assign('index.html');
  }
});
