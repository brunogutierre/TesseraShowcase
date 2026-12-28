import { expect, test } from './fixtures';

// The bank moved from the site root to bank/. Links shared before the move must keep working.
test('the site root forwards to the bank and keeps the screen in the hash', async ({ page }) => {
  await page.goto('/TesseraShowcase/#/transactions');
  await expect(page).toHaveURL(/\/TesseraShowcase\/bank\/#\/transactions$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Transactions' })).toBeVisible();
});

test('the site root without a hash opens the bank overview', async ({ page }) => {
  await page.goto('/TesseraShowcase/');
  await expect(page).toHaveURL(/\/TesseraShowcase\/bank\/$/);
  await expect(page).toHaveTitle(/Northvale Bank/);
});
