import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Supports local dev, GitHub Pages (/Invitation-1/), and custom domains cleanly
const base =
  process.env.VITE_BASE_PATH ??
  (process.env.GITHUB_ACTIONS ? '/Invitation-1/' : './');

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          motion: ['framer-motion', 'gsap'],
          swiper: ['swiper'],
        },
      },
    },
  },
});
