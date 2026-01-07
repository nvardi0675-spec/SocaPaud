import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // This replaces 'process.env.API_KEY' with the value of Netlify's VITE_API_KEY environment variable during build.
    // Netlify automatically makes build environment variables available as VITE_ prefixed variables in Vite.
    'process.env.API_KEY': JSON.stringify(process.env.VITE_API_KEY),
  },
  build: {
    outDir: 'dist', // Default build output directory for Vite
  },
});