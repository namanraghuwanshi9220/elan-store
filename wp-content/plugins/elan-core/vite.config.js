import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist', // Compiled files yahan jayengi
    rollupOptions: {
      // Vite ko batayein ki entry point "src/index.js" hai, index.html nahi
      input: path.resolve(__dirname, 'src/index.js'), 
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]'
      }
    }
  }
});
