import './style.css';
import { onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase.js';

// ------------------------------------------
// サインイン処理 (index.html での処理)
// ------------------------------------------
const formSignIn = document.getElementById('form-sign-in');

if (formSignIn) {
  formSignIn.onsubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        console.log('サインイン成功');
      })
      .catch((error) => {
        console.error('サインイン失敗:', error.code);
        alert(`サインインエラー: ${error.message}`);
      });
  };
}

onAuthStateChanged(auth, (user) => {
  if (user != null) {
    if (
      window.location.pathname.endsWith('index.html') ||
      window.location.pathname === '/' ||
      window.location.pathname.endsWith('/')
    ) {
      window.location.assign('todo.html');
    }
  }
});
