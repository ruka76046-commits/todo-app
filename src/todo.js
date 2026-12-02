import { onAuthStateChanged, signOut } from 'firebase/auth';
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
} from 'firebase/firestore';
import { auth, db } from './firebase.js';

const userEmailSpan = document.getElementById('user-email');
const signOutBtn = document.getElementById('sign-out-btn');
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

const filterAllBtn = document.getElementById('filter-all');
const filterActiveBtn = document.getElementById('filter-active');
const filterCompletedBtn = document.getElementById('filter-completed');

let currentUser = null;
let currentFilter = 'all';

async function loadTodos() {
  if (!currentUser) return;

  const itemsRef = collection(db, 'todo', currentUser.uid, 'items');
  let q;

  if (currentFilter === 'active') {
    q = query(itemsRef, where('checked', '==', false), orderBy('time', 'asc'));
  } else if (currentFilter === 'completed') {
    q = query(itemsRef, where('checked', '==', true), orderBy('time', 'asc'));
  } else {
    q = query(itemsRef, orderBy('time', 'asc'));
  }

  const querySnapshot = await getDocs(q);
  todoList.innerHTML = '';

  for (const itemDocSnapshot of querySnapshot.docs) {
    const data = itemDocSnapshot.data();
    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = data.checked;

    checkbox.onchange = async () => {
      await updateDoc(itemDocSnapshot.ref, {
        checked: checkbox.checked,
      });
      if (currentFilter !== 'all') {
        await loadTodos();
      }
    };

    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.value = data.title;

    titleInput.onchange = async () => {
      await updateDoc(itemDocSnapshot.ref, {
        title: titleInput.value,
      });
    };

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '×';
    deleteBtn.onclick = async () => {
      await deleteDoc(itemDocSnapshot.ref);
      li.remove();
    };

    li.appendChild(checkbox);
    li.appendChild(titleInput);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  }
}

onAuthStateChanged(auth, async (user) => {
  if (user) {
    currentUser = user;
    userEmailSpan.textContent = user.email;
    await loadTodos();
  } else {
    location.href = 'index.html';
  }
});

signOutBtn.onclick = async () => {
  await signOut(auth);
  location.href = 'index.html';
};

todoForm.onsubmit = async (event) => {
  event.preventDefault();
  if (!currentUser) return;

  const title = todoInput.value.trim();
  if (!title) return;

  await addDoc(collection(db, 'todo', currentUser.uid, 'items'), {
    checked: false,
    title: title,
    time: new Date(),
  });

  todoInput.value = '';
  await loadTodos();
};

filterAllBtn.onclick = async () => {
  currentFilter = 'all';
  await loadTodos();
};

filterActiveBtn.onclick = async () => {
  currentFilter = 'active';
  await loadTodos();
};

filterCompletedBtn.onclick = async () => {
  currentFilter = 'completed';
  await loadTodos();
};
