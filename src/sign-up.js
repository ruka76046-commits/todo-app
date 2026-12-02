import './style.css';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth } from './firebase.js';

const formSignUp = document.getElementById('form-sign-up');

if (formSignUp) {
  formSignUp.onsubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        console.log('登録成功');
      })
      .catch((error) => {
        console.error('登録失敗:', error.code);
        if (error.code === 'auth/email-already-in-use') {
          alert('このメールアドレスは既に登録されています。');
        } else if (error.code === 'auth/weak-password') {
          alert('パスワードは6文字以上で入力してください。');
        } else if (error.code === 'auth/invalid-email') {
          alert('無効なメールアドレス形式です。');
        } else {
          alert(`登録エラー: ${error.message}`);
        }
      });
  };
}

// 登録・ログインの後user.html
onAuthStateChanged(auth, (user) => {
  if (user != null) {
    window.location.assign('user.html');
  }
});
