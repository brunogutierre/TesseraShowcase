// Assembles the GitHub Pages artifact: each app's build goes into its own folder of dist/,
// which Pages serves at /TesseraShowcase/.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';

const APPS = [{ from: 'apps/bank/dist', to: 'dist/bank' }];

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
for (const app of APPS) cpSync(app.from, app.to, { recursive: true });

// Until the landing page exists, the site root forwards to the bank. The hash is kept, so links
// from before the move (/TesseraShowcase/#/transactions) still open the same bank screen.
writeFileSync(
  'dist/index.html',
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Tessera Showcase</title>
    <script>location.replace('bank/' + location.hash);</script>
    <meta http-equiv="refresh" content="0; url=bank/" />
  </head>
  <body>
    <p><a href="bank/">Open Northvale Bank</a></p>
  </body>
</html>
`,
);

console.log(`Assembled dist/ from ${APPS.map((app) => app.from).join(', ')}`);
