import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' hace que el sitio funcione en cualquier ruta (GitHub Pages, Netlify, una carpeta...).
export default defineConfig({
  base: './',
  plugins: [react()],
});
