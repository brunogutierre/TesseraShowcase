import { expect, test } from './fixtures';

test('the questions open one at a time and follow the arrow keys', async ({ page }) => {
  await page.goto('#/help');
  const first = page.getByRole('button', { name: 'Is Northvale a real bank?' });
  const second = page.getByRole('button', { name: 'How long does a transfer take?' });
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByText('Northvale Bank is a fictional company, and every')).toBeVisible();

  await second.click();
  await expect(second).toHaveAttribute('aria-expanded', 'true');
  await expect(first).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByText('arrives within 30 minutes')).toBeVisible();

  await second.press('ArrowDown');
  await expect(
    page.getByRole('button', { name: 'Why can I not send more than my balance?' }),
  ).toBeFocused();
});

test('the footer leads to the accessibility statement', async ({ page }) => {
  await page.goto('');
  await page
    .getByRole('contentinfo')
    .getByRole('link', { name: 'Accessibility statement' })
    .click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Accessibility statement' }),
  ).toBeFocused();
  await expect(page.getByRole('heading', { level: 2, name: 'Known limitations' })).toBeVisible();
});
