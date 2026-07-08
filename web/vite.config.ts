import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  // Deployed at the domain root (iosmichael.github.io), so base is '/'.
  base: '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'esnext',
    // Output relative to this web/ package -> web/build (uploaded by CI).
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
});
