// Fetches the built Tessera Pro demos into pro-dist/, for scripts/assemble.mjs to copy into the
// site. Their source is private (brunogutierre/tessera-pro); its CI publishes only the build, as
// one commit on this repository's `pro-dist` branch. Without that branch (a fork, or before the
// first publish) the site is built without the Pro demos.
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';

const REMOTE =
  process.env.PRO_DIST_REMOTE ?? 'https://github.com/brunogutierre/TesseraShowcase.git';
const git = (...args) =>
  execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

rmSync('pro-dist', { recursive: true, force: true });
try {
  git('fetch', '--quiet', '--depth=1', REMOTE, 'pro-dist');
} catch {
  console.log('No pro-dist branch: building the site without the Tessera Pro demos.');
  process.exit(0);
}
mkdirSync('pro-dist');
// Only the demos' folders; the branch also holds the workflow that asks for a redeploy.
const archive = execFileSync('git', ['archive', 'FETCH_HEAD', 'admin']);
execFileSync('tar', ['-x', '-C', 'pro-dist'], { input: archive });
console.log(`Fetched pro-dist ${git('rev-parse', '--short', 'FETCH_HEAD').trim()} into pro-dist/`);
