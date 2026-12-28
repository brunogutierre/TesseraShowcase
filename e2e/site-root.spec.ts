import { expect, expectNoAxeViolations, test } from './fixtures';

// The bank moved from the site root to bank/. Links shared before the move must keep working.
test('an old bank link at the site root opens the same bank screen', async ({ page }) => {
  await page.goto('/TesseraShowcase/#/transactions');
  await expect(page).toHaveURL(/\/TesseraShowcase\/bank\/#\/transactions$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Transactions' })).toBeVisible();
});

test('the landing page leads to the bank demo', async ({ page }) => {
  await page.goto('/TesseraShowcase/');
  await expect(page).toHaveTitle(/^Tessera Showcase/);
  await page.getByRole('link', { name: 'Open Northvale Bank' }).click();
  await expect(page).toHaveURL(/\/TesseraShowcase\/bank\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Overview' })).toBeVisible();
});

test('the mosaic is described by its caption, not read three times', async ({ page }) => {
  await page.goto('/TesseraShowcase/');
  const figure = page.getByRole('figure');
  await expect(figure).toHaveAccessibleName(/The same card in the Fintech, Care and Enterprise/);
  await expect(figure.getByRole('button')).toHaveCount(0);
});

test('the dark mode button switches the page and is remembered', async ({ page }) => {
  await page.goto('/TesseraShowcase/');
  const html = page.locator('html');
  const toggle = page.getByRole('button', { name: 'Dark mode' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(html).toHaveAttribute('data-tes-mode', 'dark');
  await page.reload();
  await expect(html).toHaveAttribute('data-tes-mode', 'dark');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
});

for (const mode of ['light', 'dark']) {
  test(`the landing page has no axe violations in ${mode} mode`, async ({ page }) => {
    await page.addInitScript((saved) => localStorage.setItem('showcase.mode', saved), mode);
    await page.goto('/TesseraShowcase/');
    await expect(page.locator('html')).toHaveAttribute('data-tes-mode', mode);
    await expectNoAxeViolations(page);
  });
}

test('the landing page does not scroll sideways', async ({ page }) => {
  await page.goto('/TesseraShowcase/');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test('the landing page leads to the clinic demo', async ({ page }) => {
  await page.goto('/TesseraShowcase/');
  await page.getByRole('link', { name: 'Open Lakeshore Family Clinic' }).click();
  await expect(page).toHaveURL(/\/TesseraShowcase\/clinic\/en\/$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Sign in to your portal' }),
  ).toBeVisible();
});
