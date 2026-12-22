# Tessera Showcase

Live demo products built with the published [Tessera](https://github.com/brunogutierre/Tessera)
packages, exactly as a customer would use them.

**Live site:** https://brunogutierre.github.io/TesseraShowcase/

## Northvale Bank

A demo digital bank for a fictional company, built with
[`@brunogutierre/tessera-react`](https://www.npmjs.com/package/@brunogutierre/tessera-react) and the
Fintech theme. It is open source (MIT); a fuller version is planned for Tessera Pro.

## Stack

- React 19, TypeScript (strict) and Vite
- `@brunogutierre/tessera-react`, `tessera-styles` and `tessera-tokens` from npm, never from the
  Tessera source tree
- GitHub Pages, deployed by GitHub Actions on every push to `main`

## Decisions

- **Published packages only.** The demo installs Tessera from npm, so it shows what a real
  consumer gets, and a broken release shows up here first.
- **No backend.** Accounts and transactions are typed, fixed sample data in the app.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173/TesseraShowcase/
npm run build      # type-check and build into dist/
npm run lint
npm run test:e2e   # Playwright and axe (WCAG 2.2 AA) against the production build
```

## License

[MIT](LICENSE)
