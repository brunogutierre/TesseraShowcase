import { expect, test } from './fixtures';

test('a transaction opens from the list and the breadcrumbs lead back', async ({ page }) => {
  await page.goto('#/transactions');
  const link = page.getByRole('link', { name: 'Vidéotron' }).first();
  await link.click();

  await expect(page).toHaveURL(/#\/transactions\/t\d+$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Vidéotron' })).toBeFocused();
  const trail = page.getByRole('navigation', { name: 'Breadcrumb' });
  await expect(trail.getByText('Vidéotron')).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('region', { name: 'Transaction details' })).toContainText('Bills');
  // The main navigation marks the section, not the page.
  await expect(
    page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Transactions' }),
  ).toHaveAttribute('aria-current', 'true');

  await trail.getByRole('link', { name: 'Transactions' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Transactions' })).toBeVisible();
});

test('a transaction link is reachable with the arrow keys inside the grid', async ({ page }) => {
  await page.goto('#/transactions');
  // The grid has one tab stop; the arrow keys move from cell to cell and into a cell's link.
  await page.getByRole('gridcell').first().click();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('link', { name: 'Vidéotron' }).first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1, name: 'Vidéotron' })).toBeFocused();
});

test('an unknown transaction says so', async ({ page }) => {
  await page.goto('#/transactions/t9999');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Transaction not found' }),
  ).toBeVisible();
});
