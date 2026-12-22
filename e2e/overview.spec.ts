import { expect, test } from './fixtures';

test('the month so far compares money in and out with the same days last month', async ({
  page,
}) => {
  await page.goto('');
  const month = page.getByRole('region', { name: 'December so far' });
  await expect(month).toContainText('Money in');
  await expect(month).toContainText('Money out');
  // Spending less is good news, and the direction is spoken, not only colored.
  await expect(month).toContainText('vs the same days last month');
  await expect(month.getByText('decrease', { exact: false })).toHaveCount(1);
});

test('the savings goal and the credit use are progress bars with spoken values', async ({
  page,
}) => {
  await page.goto('');
  const savings = page.getByRole('progressbar', { name: 'Emergency fund goal' });
  await expect(savings).toHaveAttribute('aria-valuetext', '73%');
  const credit = page.getByRole('progressbar', { name: 'Credit used' });
  await expect(credit).toHaveAttribute('aria-valuetext', '16%');
});
