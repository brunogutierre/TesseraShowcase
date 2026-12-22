import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages serves the site under /TesseraShowcase/.
export default defineConfig({ base: '/TesseraShowcase/', plugins: [react()] });
