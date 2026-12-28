import { expect, test } from './fixtures';

test('the main navigation marks the current page and moves focus to its heading', async ({
  page,
}) => {
  await page.goto('');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.getByRole('link', { name: 'Overview' })).toHaveAttribute('aria-current', 'page');

  await nav.getByRole('link', { name: 'Transactions' }).click();
  await expect(page).toHaveURL(/#\/transactions$/);
  await expect(page).toHaveTitle('Transactions · Northvale Bank');
  await expect(page.getByRole('heading', { level: 1, name: 'Transactions' })).toBeFocused();
  await expect(nav.getByRole('link', { name: 'Transactions' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(nav.getByRole('link', { name: 'Overview' })).not.toHaveAttribute('aria-current');
});

test('the skip link moves focus to the main content', async ({ page }) => {
  await page.goto('');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await skip.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await expect(page).toHaveURL(/\/TesseraShowcase\/bank\/$/);
});

test('an unknown address shows a page that leads back', async ({ page }) => {
  await page.goto('#/nowhere');
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  await page.getByRole('link', { name: 'Go to the overview' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Overview' })).toBeVisible();
});

test('no page scrolls sideways', async ({ page }) => {
  for (const hash of ['#/', '#/transactions', '#/transfer', '#/settings']) {
    await page.goto(hash);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, hash).toBeLessThanOrEqual(0);
  }
});
