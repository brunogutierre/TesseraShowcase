import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages serves the site under /TesseraShowcase/; the bank lives in its bank/ folder.
export default defineConfig({ base: '/TesseraShowcase/bank/', plugins: [react()] });
