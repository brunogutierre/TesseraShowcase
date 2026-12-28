// Assembles the GitHub Pages artifact: each app's build goes into its own folder of dist/,
// which Pages serves at /TesseraShowcase/. The landing page is the site root.
import { cpSync, rmSync, writeFileSync } from 'node:fs';

const APPS = [
  { from: 'apps/landing/dist', to: 'dist' },
  { from: 'apps/bank/dist', to: 'dist/bank' },
  // One prerendered build per language: dist/clinic/en/ and dist/clinic/fr-CA/.
  { from: 'apps/clinic/dist/clinic/browser', to: 'dist/clinic' },
];

rmSync('dist', { recursive: true, force: true });
for (const app of APPS) cpSync(app.from, app.to, { recursive: true });

// /clinic/ itself has no page: it sends French browsers to fr-CA/ and everyone else to en/.
writeFileSync(
  'dist/clinic/index.html',
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Lakeshore Family Clinic</title>
    <meta name="robots" content="noindex" />
    <script>
      location.replace(navigator.languages.some((l) => l.startsWith('fr')) ? 'fr-CA/' : 'en/');
    </script>
    <meta http-equiv="refresh" content="1; url=en/" />
  </head>
  <body>
    <p><a href="en/">Lakeshore Family Clinic</a> · <a href="fr-CA/" lang="fr-CA">Clinique familiale Lakeshore</a></p>
  </body>
</html>
`,
);

console.log(`Assembled dist/ from ${APPS.map((app) => app.from).join(', ')}`);
