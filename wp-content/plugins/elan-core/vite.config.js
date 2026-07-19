import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => {
  return {
    plugins: [react()],
    // Dynamic Base Path: '/' for local dev server, custom path for production builds
    base: command === 'serve' ? '/' : '/wp-content/plugins/elan-core/dist/',
    build: {
      manifest: true,
      outDir: 'dist',
      assetsDir: 'assets',
      rollupOptions: {
        input: 'src/main.jsx'
      }
    }
  };
});