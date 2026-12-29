import { expect, expectNoAxeViolations, test } from './fixtures';

const EN = '/TesseraShowcase/clinic/en/';
const FR = '/TesseraShowcase/clinic/fr-CA/';
const DASHBOARD = `${EN}dashboard`;

test('the clinic address opens the English portal for an English browser', async ({ page }) => {
  await page.goto('/TesseraShowcase/clinic/');
  await expect(page).toHaveURL(new RegExp(`${EN}dashboard/?$`));
  await expect(page).toHaveTitle('Dashboard · Lakeshore Family Clinic');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test.describe('a French browser', () => {
  test.use({ locale: 'fr-CA' });

  test('is sent to the French portal', async ({ page }) => {
    await page.goto('/TesseraShowcase/clinic/');
    await expect(page).toHaveURL(new RegExp(`${FR}dashboard/?$`));
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr-CA');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bonjour Élise');
  });
});

test('the page is prerendered: its content is in the HTML before any script runs', async ({
  request,
}) => {
  const html = await (await request.get(`${DASHBOARD}/`)).text();
  expect(html).toContain('Hello, Élise');
  expect(html).toContain('<base href="/TesseraShowcase/clinic/en/">');
});

test('the prerendered page is hydrated, not drawn again', async ({ page }) => {
  // Drawing it again would flash and shift the layout (Lighthouse CLS), and lose early clicks.
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      (window as unknown as { prerendered: Element | null }).prerendered =
        document.querySelector('main h1');
    });
  });
  await page.goto(DASHBOARD, { waitUntil: 'networkidle' });
  const reused = await page.evaluate(
    () =>
      document.querySelector('main h1') ===
      (window as unknown as { prerendered: Element | null }).prerendered,
  );
  expect(reused).toBe(true);
});

test('the language link opens the same page in the other language', async ({ page }) => {
  await page.goto(DASHBOARD);
  const french = page.getByRole('link', { name: 'Français' });
  await expect(french).toHaveAttribute('hreflang', 'fr-CA');
  await french.click();
  await expect(page).toHaveURL(new RegExp(`${FR}dashboard/?$`));
  await expect(page).toHaveTitle('Tableau de bord · Clinique familiale Lakeshore');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(new RegExp(`${EN}dashboard/?$`));
});

test('dark mode is shared with the rest of the showcase', async ({ page }) => {
  await page.goto(DASHBOARD);
  await page.getByRole('button', { name: 'Dark mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-tes-mode', 'dark');
  await page.goto('/TesseraShowcase/');
  await expect(page.locator('html')).toHaveAttribute('data-tes-mode', 'dark');
});

test('the right-to-left preview flips the page and survives a reload', async ({ page }) => {
  await page.goto(DASHBOARD);
  const toggle = page.getByRole('button', { name: 'Right to left' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
});

test('the skip link moves focus to the page content', async ({ page }) => {
  await page.goto(DASHBOARD);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('an unknown portal address shows the not-found page', async ({ page }) => {
  await page.goto(DASHBOARD);
  await page.evaluate(() => {
    history.pushState(null, '', 'no-such-page');
    dispatchEvent(new PopStateEvent('popstate'));
  });
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  await page.getByRole('link', { name: 'Go to the home page' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hello, Élise');
});

for (const [name, path] of [
  ['English', EN],
  ['French', FR],
] as const) {
  for (const mode of ['light', 'dark']) {
    test(`the ${name} dashboard has no axe violations in ${mode} mode`, async ({ page }) => {
      await page.addInitScript((saved) => localStorage.setItem('showcase.mode', saved), mode);
      await page.goto(`${path}dashboard`);
      await expect(page.locator('html')).toHaveAttribute('data-tes-mode', mode);
      await expectNoAxeViolations(page);
    });
  }
}

test('the portal does not scroll sideways', async ({ page }) => {
  await page.goto(DASHBOARD);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test.describe('the dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(DASHBOARD);
  });

  test('leads with the next appointment and how to prepare', async ({ page }) => {
    const next = page.getByRole('region', { name: 'Next appointment' });
    await expect(next).toContainText('Thursday, February 18, 2:30 PM');
    await expect(next).toContainText('Annual check-up');
    await expect(next).toContainText('Dr. Amélie Gagnon, Family physician');
    await expect(next).toContainText('Before you come:');
    await expect(next.getByRole('listitem')).toHaveText([
      'Tuesday, March 2: Physiotherapy: left knee',
    ]);
  });

  test('counts unread messages and shows new results with their status', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Messages 2 unread' })).toBeVisible();
    await expect(
      page.getByRole('alert').or(page.getByRole('status')).or(page.locator('tes-alert')),
    ).toContainText('2 results from Feb 10, 2027 are ready.');
    const results = page.getByRole('region', { name: 'Latest results' });
    await expect(results.getByRole('listitem')).toHaveCount(2);
    await expect(results).toContainText('To discuss');
  });

  test('lists the care team without repeating each name to screen readers', async ({ page }) => {
    const team = page.getByRole('region', { name: 'Your care team' });
    await expect(team.getByRole('listitem')).toHaveCount(3);
    await expect(team.getByRole('img')).toHaveCount(0);
  });
});

test('dates and times follow the French conventions in French', async ({ page }) => {
  await page.goto(`${FR}dashboard`);
  const next = page.getByRole('region', { name: 'Prochain rendez-vous' });
  await expect(next).toContainText('jeudi 18 février, 14 h 30');
  await expect(next).toContainText('Bilan de santé annuel');
  await expect(page.getByRole('heading', { name: 'Messages 2 non lus' })).toBeVisible();
});
