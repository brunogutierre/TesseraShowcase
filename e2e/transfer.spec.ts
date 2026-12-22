import { expect, test } from './fixtures';

test('an empty transfer lists its errors, and each one leads to its field', async ({ page }) => {
  await page.goto('#/transfer');
  await page.getByRole('button', { name: 'Review transfer' }).click();

  // The error summary is announced by taking focus, so it needs no live role.
  const summary = page.locator('.transfer__summary');
  await expect(summary).toBeFocused();
  await expect(summary).toContainText('Choose who receives the money.');
  await expect(summary).toContainText('Enter an amount, such as 250.00.');

  await summary.getByRole('link', { name: /Enter an amount/ }).click();
  await expect(page.getByRole('textbox', { name: /Amount/ })).toBeFocused();
  await expect(page).toHaveURL(/#\/transfer$/);
});

test('an amount above the balance is refused', async ({ page }) => {
  await page.goto('#/transfer');
  await page.getByRole('textbox', { name: /Amount/ }).fill('999999');
  await page.getByRole('button', { name: 'Review transfer' }).click();
  await expect(page.locator('.transfer__summary')).toContainText(
    'or less: that is what the account has',
  );
});

test('a valid transfer is confirmed in a dialog and announced by a toast', async ({ page }) => {
  await page.goto('#/transfer');
  await page.getByRole('button', { name: /^To/ }).click();
  await page.getByRole('option', { name: 'Léa Martin' }).click();
  await page.getByRole('textbox', { name: /Amount/ }).fill('125.50');
  await page.getByRole('button', { name: 'Review transfer' }).click();

  const dialog = page.getByRole('dialog', { name: 'Confirm the transfer' });
  await expect(dialog).toContainText('Léa Martin');
  await expect(dialog).toContainText('$125.50');
  await dialog.getByRole('button', { name: 'Send money' }).click();

  await expect(dialog).toBeHidden();
  await expect(page.getByText('Sent $125.50 to Léa Martin.')).toBeVisible();
  await expect(page.getByRole('textbox', { name: /Amount/ })).toHaveValue('');
});
