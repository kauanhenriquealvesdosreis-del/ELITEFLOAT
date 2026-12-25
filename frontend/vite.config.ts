import { defineConfig } from 'vite';

// base './' keeps asset paths working on GitHub Pages (project site) and local preview.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
