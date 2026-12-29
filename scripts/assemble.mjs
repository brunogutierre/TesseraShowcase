// Assembles the GitHub Pages artifact: each app's build goes into its own folder of dist/,
// which Pages serves at /TesseraShowcase/. The landing page is the site root.
import { cpSync, existsSync, rmSync, writeFileSync } from 'node:fs';

const APPS = [
  { from: 'apps/landing/dist', to: 'dist' },
  { from: 'apps/bank/dist', to: 'dist/bank' },
  // One prerendered build per language: dist/clinic/en/ and dist/clinic/fr-CA/.
  { from: 'apps/clinic/dist/clinic/browser', to: 'dist/clinic' },
];

// The Tessera Pro demos, when scripts/fetch-pro-dist.mjs fetched them (`npm run fetch:pro`).
if (existsSync('pro-dist/admin')) APPS.push({ from: 'pro-dist/admin', to: 'dist/admin' });

rmSync('dist', { recursive: true, force: true });
for (const app of APPS) cpSync(app.from, app.to, { recursive: true });

/** A bilingual app's folder has no page: it sends French browsers to fr-CA/, others to en/. */
function languageRedirect(folder, en, fr) {
  writeFileSync(
    `${folder}/index.html`,
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${en}</title>
    <meta name="robots" content="noindex" />
    <script>
      location.replace(navigator.languages.some((l) => l.startsWith('fr')) ? 'fr-CA/' : 'en/');
    </script>
    <meta http-equiv="refresh" content="1; url=en/" />
  </head>
  <body>
    <p><a href="en/">${en}</a> · <a href="fr-CA/" lang="fr-CA">${fr}</a></p>
  </body>
</html>
`,
  );
}

languageRedirect('dist/clinic', 'Lakeshore Family Clinic', 'Clinique familiale Lakeshore');
if (existsSync('dist/admin')) languageRedirect('dist/admin', 'Kestrel Admin', 'Kestrel Admin');

console.log(`Assembled dist/ from ${APPS.map((app) => app.from).join(', ')}`);
