import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        user: resolve(import.meta.dirname, 'user.html'),
        'sign-in-google': resolve(import.meta.dirname, 'sign-in-google.html'),
        'sign-up': resolve(import.meta.dirname, 'sign-up.html'),
        memo: resolve(import.meta.dirname, 'memo.html'),
        todo: resolve(import.meta.dirname, 'todo.html'),
      },
    },
  },
});
