// Assembles the GitHub Pages artifact: each app's build goes into its own folder of dist/,
// which Pages serves at /TesseraShowcase/. The landing page is the site root.
import { cpSync, rmSync } from 'node:fs';

const APPS = [
  { from: 'apps/landing/dist', to: 'dist' },
  { from: 'apps/bank/dist', to: 'dist/bank' },
];

rmSync('dist', { recursive: true, force: true });
for (const app of APPS) cpSync(app.from, app.to, { recursive: true });

console.log(`Assembled dist/ from ${APPS.map((app) => app.from).join(', ')}`);
