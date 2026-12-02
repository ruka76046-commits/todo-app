import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from './firebase.js';

const memoForm = document.getElementById('memo-form');
const memoInput = document.getElementById('memo-input');
const memoList = document.getElementById('memo-list');

const itemsCollectionRef = collection(db, 'items');

async function loadMemos() {
  const q = query(itemsCollectionRef, orderBy('timestamp', 'asc'));
  const querySnapshot = await getDocs(q);

  memoList.innerHTML = '';

  for (const itemDocSnapshot of querySnapshot.docs) {
    const data = itemDocSnapshot.data();

    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = data.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '削除';

    deleteBtn.onclick = async () => {
      await deleteDoc(itemDocSnapshot.ref);
      li.remove();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);

    memoList.appendChild(li);
  }
}

memoForm.onsubmit = async (event) => {
  event.preventDefault();

  const text = memoInput.value.trim();
  if (!text) return;

  await addDoc(itemsCollectionRef, {
    text: text,
    timestamp: new Date(),
  });

  memoInput.value = '';

  await loadMemos();
};

loadMemos();
