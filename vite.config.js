import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' permite publicar no GitHub Pages (subpasta do repositório)
// e também abrir o build a partir de qualquer caminho relativo.
export default defineConfig({
  base: './',
  plugins: [react()],
});
