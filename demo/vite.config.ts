import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  base: '/scroll-timeline-react/',
  plugins: [react()],
  root: resolve(__dirname, '.'),
  resolve: {
    alias: {
      'scroll-timeline-react': resolve(__dirname, '../src/index.ts'),
    },
  },
  server: {
    port: 3819,
    strictPort: true,
    open: true,
  },
  preview: {
    port: 3819,
    strictPort: true,
  },
  build: {
    outDir: resolve(__dirname, '../dist-demo'),
    emptyOutDir: true,
  },
});
