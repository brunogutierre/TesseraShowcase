import { expect, test } from './fixtures';

test('search narrows the list and clearing the filters brings it back', async ({ page }) => {
  await page.goto('#/transactions');
  const summary = page.getByRole('status').filter({ hasText: /transactions/ });
  const total = await summary.textContent();

  await page.getByRole('searchbox', { name: 'Search' }).fill('spotify');
  await expect(summary).not.toHaveText(total ?? '');
  const rows = page.getByRole('row').filter({ hasNot: page.getByRole('columnheader') });
  await expect(rows.first()).toContainText('Spotify');
  for (const row of await rows.all()) await expect(row).toContainText('Spotify');

  await page.getByRole('searchbox', { name: 'Search' }).fill('no such merchant');
  await expect(summary).toHaveText('No transactions match these filters.');

  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(summary).toHaveText(total ?? '');
});

test('sorting by amount and moving to the next page', async ({ page }) => {
  await page.goto('#/transactions');
  await page.getByRole('columnheader', { name: /Amount/ }).click();
  await expect(page.getByRole('row').nth(1)).toContainText('Northvale Visa payment');

  await page.getByRole('button', { name: 'Next page' }).click();
  await expect(page.getByText('11–20 of 70')).toBeVisible();
});
