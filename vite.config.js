import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // Porta do servidor de desenvolvimento
    open: true, // Abre o navegador automaticamente
  },
  build: {
    outDir: 'dist', // Diretório de saída para build
  },
  resolve: {
    alias: {
      '@': '/src', // Alias para facilitar importações
    },
  },
});
