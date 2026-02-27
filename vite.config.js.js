import { defineConfig } from 'vite';
import handlebars from 'vite-plugin-handlebars';
import { resolve } from 'path';

export default defineConfig({
  // Setting the root to 'src' makes Vite look directly inside that folder
  root: 'src',
  plugins: [
    handlebars({
      partialDirectory: resolve(__dirname, 'src/templates'),
    }),
  ],
  build: {
    // This tells Vite to put the final files in the main 'dist' folder
    outDir: '../dist',
    emptyOutDir: true,
  },
});
