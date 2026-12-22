import { expect, test } from './fixtures';

test('appearance choices apply at once and survive a reload', async ({ page }) => {
  await page.goto('#/settings');
  const html = page.locator('html');

  await page.getByRole('radio', { name: 'Dark' }).check();
  await expect(html).toHaveAttribute('data-tes-mode', 'dark');
  await page.getByRole('switch', { name: /Right-to-left layout/ }).check();
  await expect(html).toHaveAttribute('dir', 'rtl');

  await page.reload();
  await expect(html).toHaveAttribute('data-tes-mode', 'dark');
  await expect(html).toHaveAttribute('dir', 'rtl');
  await expect(page.getByRole('radio', { name: 'Dark' })).toBeChecked();
});

test('the settings tabs follow the arrow keys', async ({ page }) => {
  await page.goto('#/settings');
  const appearance = page.getByRole('tab', { name: 'Appearance' });
  await appearance.click();
  await appearance.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Alerts' })).toBeFocused();
  await expect(page.getByRole('tabpanel', { name: 'Alerts' })).toBeVisible();
});
