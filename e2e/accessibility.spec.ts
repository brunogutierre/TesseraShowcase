import { expectNoAxeViolations, test, usePreferences, expect } from './fixtures';

const ROUTES = [
  { hash: '#/', heading: 'Overview' },
  { hash: '#/transactions', heading: 'Transactions' },
  { hash: '#/transfer', heading: 'Transfer money' },
  { hash: '#/settings', heading: 'Settings' },
  { hash: '#/help', heading: 'Help' },
  { hash: '#/accessibility', heading: 'Accessibility statement' },
  { hash: '#/transactions/t0001', heading: 'Simons' },
  { hash: '#/nowhere', heading: 'Page not found' },
];

const VARIANTS: { name: string; preferences: Record<string, string> }[] = [
  { name: 'light', preferences: { mode: 'light' } },
  { name: 'dark', preferences: { mode: 'dark' } },
  { name: 'right to left', preferences: { dir: 'rtl' } },
];

for (const variant of VARIANTS) {
  test.describe(`axe, ${variant.name}`, () => {
    test.beforeEach(async ({ page }) => {
      await usePreferences(page, variant.preferences);
    });

    for (const route of ROUTES) {
      test(route.heading, async ({ page }) => {
        await page.goto(route.hash);
        await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible();
        await expectNoAxeViolations(page);
      });
    }
  });
}

test('axe, the transfer form with errors and the confirmation dialog', async ({ page }) => {
  await page.goto('#/transfer');
  await page.getByRole('button', { name: 'Review transfer' }).click();
  await expect(page.locator('.transfer__summary')).toBeFocused();
  await expectNoAxeViolations(page);

  await page.getByRole('button', { name: /^To/ }).click();
  await page.getByRole('option', { name: 'Léa Martin' }).click();
  await page.getByRole('textbox', { name: /Amount/ }).fill('40');
  await page.getByRole('button', { name: 'Review transfer' }).click();
  await expect(page.getByRole('dialog', { name: 'Confirm the transfer' })).toBeVisible();
  await expectNoAxeViolations(page);
});

// WCAG 1.4.10 Reflow: 320 CSS pixels is a 1280-pixel-wide screen at 400% zoom.
test.describe('reflow at 320 pixels', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  for (const route of ROUTES) {
    test(route.heading, async ({ page }) => {
      await page.goto(route.hash);
      await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, 'sideways scrolling in pixels').toBeLessThanOrEqual(0);
    });
  }
});
