import { existsSync } from 'node:fs';
import { expect, expectNoAxeViolations, test } from './fixtures';

// The Tessera Pro demos are built elsewhere (private source) and fetched by `npm run fetch:pro`;
// a build without them skips these checks. The demos' own repository tests them in depth.
const HAS_ADMIN = existsSync('dist/admin/en/index.html');

test.describe('Tessera Pro: Kestrel admin console', () => {
  test.skip(!HAS_ADMIN, 'pro-dist was not fetched');

  test('the landing page leads to the console', async ({ page }) => {
    await page.goto('/TesseraShowcase/');
    await page.getByRole('link', { name: 'Open Kestrel Admin' }).click();
    await expect(page).toHaveURL(/\/admin\/(en|fr-CA)\/$/);
  });

  test('the folder sends visitors to their language', async ({ page }) => {
    await page.goto('/TesseraShowcase/admin/');
    await expect(page).toHaveURL(/\/admin\/(en|fr-CA)\/$/);
  });

  for (const locale of ['en', 'fr-CA']) {
    test(`the ${locale} console loads with no WCAG 2.2 AA violations`, async ({ page }) => {
      await page.goto(`/TesseraShowcase/admin/${locale}/`);
      // Any page heading: the console's own tests check its wording in each language.
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expectNoAxeViolations(page);
    });
  }
});
