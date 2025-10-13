import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import path from 'path';
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
   build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),        // your main HTML file
        popup: path.resolve(__dirname, 'popup.html'),        // optional additional HTML
         curt: path.resolve(__dirname, 'curt.html'),        // optional additional HTML
          pack: path.resolve(__dirname, 'pack.html'),        // optional additional HTML
      }
    }
  }
})