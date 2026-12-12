import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  base: '/dori-alloy/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        alloy: resolve(__dirname, 'alloy/index.html'),
        docs: resolve(__dirname, 'docs/index.html'),
      },
    },
  },
});
