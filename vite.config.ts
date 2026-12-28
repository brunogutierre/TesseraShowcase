import { existsSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

const BASE = '/TesseraShowcase/';

/**
 * `npm run preview` serves dist/ the way GitHub Pages does, so the e2e tests see what visitors see:
 * a folder address without its trailing slash (a prerendered clinic page) gets a 301 to the slash.
 */
function pagesTrailingSlash(): Plugin {
  return {
    name: 'pages-trailing-slash',
    configurePreviewServer(server) {
      server.middlewares.use((request, response, next) => {
        const [path = '', query] = (request.url ?? '').split('?');
        const folder = `dist/${path.slice(BASE.length)}`;
        if (path.startsWith(BASE) && !path.endsWith('/') && existsSync(`${folder}/index.html`)) {
          response.statusCode = 301;
          response.setHeader('Location', `${path}/${query === undefined ? '' : `?${query}`}`);
          response.end();
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  // Pages has no single-page fallback: an unknown address is a 404, not the landing page.
  appType: 'mpa',
  plugins: [pagesTrailingSlash()],
});
