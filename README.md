# Tessera Showcase

Live demo products built with the published [Tessera](https://github.com/brunogutierre/Tessera)
design system packages, exactly as a customer would use them.

**Live site:** https://brunogutierre.github.io/TesseraShowcase/: a landing page that shows one
card in three themes and links to each demo. Northvale Bank is at
[`/bank/`](https://brunogutierre.github.io/TesseraShowcase/bank/), and the Lakeshore Family Clinic
portal, still being built, at
[`/clinic/`](https://brunogutierre.github.io/TesseraShowcase/clinic/). The Tessera Pro admin
console, Kestrel Admin, is at [`/admin/`](https://brunogutierre.github.io/TesseraShowcase/admin/).

![Northvale Bank overview: this month's money in and out, three account cards with progress bars, spending by category and recent activity](docs/overview.png)

## Northvale Bank

A demo digital bank for a fictional company, built with
[`@brunogutierre/tessera-react`](https://www.npmjs.com/package/@brunogutierre/tessera-react) in
the Fintech theme. It is open source (MIT); a fuller version is planned for Tessera Pro.

| Page                    | What it shows                                                                                                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Overview                | Month-to-date money in, out and net with change (`Stat`), account cards with goal and credit bars (`Progress`), spending by category, recent activity in a keyboard grid |
| Transactions            | Search, account and multi-select category filters, sortable columns, pagination, live result count                                                                       |
| Transaction details     | Breadcrumbs above the heading, the transaction's details, other transactions with the same party; opened from any description link                                       |
| Transfer                | A validated form with an error summary, a confirmation dialog, a loading button and a toast                                                                              |
| Settings                | Theme, light/dark/system mode and right-to-left layout for the whole app, kept in the browser; alert switches in tabs                                                    |
| Help                    | Frequently asked questions in an accordion (one open at a time, arrow keys between headers)                                                                              |
| Accessibility statement | WCAG 2.2 AA target, what to expect, how it is tested, known limitations, how to report a problem; linked from the footer                                                 |

| Transactions, dark mode                                                                                 | Settings in the Care theme, right to left                                                         |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| ![Transactions page in dark mode with filters, the table and the paginator](docs/transactions-dark.png) | ![Settings page in the Care theme, dark mode, mirrored right to left](docs/settings-care-rtl.png) |

<img src="docs/overview-phone.png" alt="The overview on a phone: account cards stacked in one column" width="260">

## Lakeshore Family Clinic

A patient portal for a fictional clinic, built with
[`@brunogutierre/tessera`](https://www.npmjs.com/package/@brunogutierre/tessera) for Angular in the
Care theme, in English and Canadian French. It is open source (MIT). Replies and bookings stay in
the browser.

| Page          | What it shows                                                                                      |
| ------------- | -------------------------------------------------------------------------------------------------- |
| Sign-in       | An email, then a one-time code (the demo shows it); errors per step, focus on each new heading     |
| Dashboard     | The next appointment and how to prepare, unread messages, new results, the care team               |
| Book          | Four checked steps: who and why, day and time (calendar and free times), how you will meet, review |
| Health record | A list filtered by kind with a live count; one prerendered page per record, lab values vs. range   |
| Messages      | Threads with an unread filter; conversations with a reply form                                     |

Every page has the shell: navigation, the language link, dark mode, the right-to-left preview and
a skip link.

## Kestrel Admin (Tessera Pro)

An admin console for a fictional company, built with
[`@brunogutierre/tessera`](https://www.npmjs.com/package/@brunogutierre/tessera) for Angular in the
Enterprise theme, in English and Canadian French. It is a commercial Tessera Pro demo: its source
is private, and this repository only receives its build (see Decisions). It runs on fixture data
with no backend.

| Page         | What it shows                                                                         |
| ------------ | ------------------------------------------------------------------------------------- |
| Sign-in      | A password, then a two-step code (the demo shows both); a forgot-password form        |
| Dashboard    | Seats used, admins without two-step verification, recent activity                     |
| Users        | Search, filters, sorting and pages; bulk actions with undo; invitations; role changes |
| User details | Profile form with an error summary, access and activity tabs                          |
| Roles        | A permissions matrix per role, with unsaved-change counts                             |
| Settings     | Organization, security, notifications and appearance (theme and mode)                 |
| API keys     | Create a key (the secret is shown once), revoke with a confirmation                   |
| Billing      | Plan and seats, the next invoice with GST and QST, invoice history as CSV             |
| Audit log    | Search, action and period filters; export as CSV                                      |

## Stack

- Bank: React 19, TypeScript (strict) and Vite
- Clinic: Angular 22 (zoneless, signals), prerendered by `@angular/ssr`, translated with
  `@angular/localize`
- `@brunogutierre/tessera`, `tessera-react`, `tessera-styles` and `tessera-tokens` from npm, never
  from the Tessera source tree
- Playwright and axe-core for end-to-end and accessibility tests
- GitHub Pages, deployed by GitHub Actions on every push to `main`

## Architecture

```
apps/
  landing/              the site root: plain HTML with Tessera's CSS classes, no framework
  bank/                 Northvale Bank (React), an npm workspace with its own Vite build
  clinic/               Lakeshore Family Clinic (Angular), prerendered once per language
scripts/assemble.mjs    copies each app's build into one Pages artifact (dist/bank/, …)
scripts/fetch-pro-dist.mjs  fetches the built Tessera Pro demos (pro-dist branch) into pro-dist/
e2e/                    Playwright specs: flows, navigation, axe in light, dark and RTL
```

Inside `apps/bank/`:

```
src/
  main.tsx              Tessera CSS in layer order, saved preferences applied before render
  app.tsx               page lookup by route, TesseraProvider (locale follows the direction)
  router.ts             hash routing in ~20 lines (useSyncExternalStore on hashchange)
  preferences.ts        theme, mode and direction: localStorage + attributes on <html>
  shell/app-shell.tsx   skip link, header and navigation, customer menu, focus on navigation
  components/           the transactions grid shared by two pages
  pages/                overview, transactions, transfer, settings (each with its own CSS)
  data/                 typed sample data: accounts, payees, 90 days of transactions, money
```

Inside `apps/clinic/`:

```
src/
  index.html            Care theme on <html>; saved mode and direction applied before paint
  app/app.ts            shell: skip link, masthead, language link, display toggles, footer
  app/preferences.ts    dark mode (shared with the whole showcase) and the right-to-left preview
  app/labels.ts         Tessera's built-in strings as $localize messages
  app/data/             typed fixtures: patient, care team, appointments, records, messages;
                        inbox.ts and agenda.ts keep threads and bookings in memory
  app/pages/            one standalone component per route, loaded lazily
  locale/               messages.fr-CA.json, the Canadian French translation
```

## Decisions

- **One repository, one app per folder.** The showcase grows to a landing page, the bank and a
  clinic portal. npm workspaces give each app its own dependencies and build, with one lockfile,
  one CI and one Pages site; three apps do not need Nx or Turborepo. Each app builds into its own
  folder and `scripts/assemble.mjs` puts them side by side. An inline script on the landing page
  forwards `#/…` links to `bank/`, so links shared before the bank moved still open the same
  screen.
- **A landing page without a framework.** It uses only `tessera-styles` and `tessera-tokens`
  classes on plain HTML, which is the CSS-only route the packages promise, and loads almost no
  JavaScript. Its theme mosaic is an illustration, so it is `inert` and hidden from assistive
  technology and described by its caption.
- **Published packages only.** The demo installs Tessera from npm, so it shows what a real
  consumer gets, and a broken release shows up here first.
- **Hash routing without a router library.** GitHub Pages serves static files only: hash URLs
  never 404 on a deep link and need no `404.html` redirect. Four pages do not justify a routing
  dependency.
- **A route change behaves like a page load** for assistive technology: the document title
  changes and focus moves to the new page's heading.
- **No backend.** Accounts and transactions are typed, deterministic sample data (a seeded
  generator and a fixed "today"), so every visit and every screenshot shows the same history.
- **Integer cents.** Amounts are stored in cents and formatted with `Intl.NumberFormat`, so sums
  never pick up floating-point noise.
- **Validate on submit, with an error summary.** The transfer form lists every problem in a
  focused summary whose links lead to the fields; each message says how to fix the problem.
- **Themes are attributes.** Tessera themes and modes are `data-tes-theme` and `data-tes-mode` on
  `<html>`, so one state change restyles the app. The right-to-left switch also sets the React
  Aria locale, so arrow keys in tabs, menus and the grid follow the mirrored layout.
- **No chart library.** Spending by category is a list with text values and decorative bars, so
  it reads the same with or without sight.
- **The clinic is prerendered, one build per language.** `outputMode: "static"` renders every
  route to HTML at build time, so the portal works on GitHub Pages with real paths (no hash), shows
  content before JavaScript loads and hydrates afterwards. `@angular/localize` compiles one build
  per locale into `clinic/en/` and `clinic/fr-CA/`, so no translation is looked up at run time and
  a missing French string fails the build. `clinic/` itself sends French browsers to `fr-CA/` and
  everyone else to `en/`.
- **The demo session is an attribute, not a guard.** Sign-in sets a sessionStorage flag mirrored on
  `<html data-clinic-session>`, applied before the first paint; both masthead states are in the
  prerendered HTML and CSS shows one. Pages stay reachable without signing in, as a demo should.
- **The language switch is a link**, not a setting: each language is its own page, so the link
  carries `hreflang` and `lang` and opens the same path in the other build.
- **The right-to-left preview** sets `dir` on `<html>` for CSS and wraps the app in the CDK `dir`
  directive, so components that read the direction (arrow keys in grids and menus) follow it too.
- **Fixture text carries both languages.** Interface strings are `$localize` messages; fixture
  records hold `{ en, 'fr-CA' }` objects, so each record stays one readable unit and a missing
  translation is a type error. Dates are formatted in the clinic's time zone, so the prerendered
  HTML and every browser show the same day.
- **A route change behaves like a page load in the clinic too**: the title names the page (or the
  record), and focus moves to the new page's heading.
- **Tessera's components share one initial chunk.** The package is one module, and the shell
  imports from it, so every component a page uses loads up front (about 100 KB compressed in
  total); pages themselves stay lazy.
- **The preview behaves like GitHub Pages** (`vite.config.ts`): a folder address without its
  trailing slash gets a 301, and an unknown address is a 404, so deep links are tested as visitors
  get them.
- **Tests against the production build** on a desktop and a phone viewport. Every test also fails
  on a console error, and axe checks WCAG 2.2 AA on every page: the bank in light, dark and
  right-to-left, the clinic in both languages and both modes, plus each booking and sign-in step.
- **Tessera Pro demos arrive as a build, not as source.** Their code is a commercial product kept
  in a private repository. Its CI publishes only the built output (minified, no source maps) as a
  single commit on this repository's `pro-dist` branch; `npm run fetch:pro` takes that branch's
  folders and `assemble.mjs` copies them into the site (`dist/admin/`). Without the branch the
  site still builds, and the Pro smoke tests skip. Rejected: pushing the build to `main` (it is
  protected and would fill the history with generated files) and a second Pages site.
- **Lighthouse budgets in CI.** Every pull request runs Lighthouse three times per page on the
  production build and fails if the median drops below 90 for performance, 100 for accessibility,
  95 for best practices or 90 for SEO, if LCP passes 2.5 s, CLS 0.1 or TBT 300 ms, or if the page
  grows past 180 KB of compressed JavaScript or 200 KB in total.

## Run it

```bash
npm install
npm run dev        # the bank at http://localhost:5173/TesseraShowcase/bank/
npm run dev -w @tessera-showcase/clinic     # the clinic in English, http://localhost:4200/TesseraShowcase/clinic/
npm run dev:fr -w @tessera-showcase/clinic  # the clinic in French
npm run fetch:pro  # optional: the built Tessera Pro demos, into pro-dist/ (not committed)
npm run build      # type-check, build every app and assemble them into dist/
npm run preview    # serve dist/ at http://localhost:4173/TesseraShowcase/
npm run lint
npm run test:e2e   # Playwright and axe (WCAG 2.2 AA) against the production build
npm run lighthouse # Lighthouse budgets against the production build (run npm run build first)
```

After changing clinic text, `npm run i18n:extract -w @tessera-showcase/clinic` writes the English
messages to `apps/clinic/src/locale/messages.json` (not committed) for comparison with the French
file.

The first `test:e2e` run needs a browser: `npx playwright install --only-shell chromium`.

## License

[MIT](LICENSE). Northvale Bank, Lakeshore Family Clinic and their customers and patients are fictional.
