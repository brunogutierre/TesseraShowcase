import type { Page } from '@playwright/test';
import { expect, expectNoAxeViolations, test } from './fixtures';

const EN = '/TesseraShowcase/clinic/en/';
const FR = '/TesseraShowcase/clinic/fr-CA/';
const DASHBOARD = `${EN}dashboard`;

test('the clinic address opens the English portal for an English browser', async ({ page }) => {
  await page.goto('/TesseraShowcase/clinic/');
  await expect(page).toHaveURL(new RegExp(`${EN}$`));
  await expect(page).toHaveTitle('Sign in · Lakeshore Family Clinic');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test.describe('a French browser', () => {
  test.use({ locale: 'fr-CA' });

  test('is sent to the French portal', async ({ page }) => {
    await page.goto('/TesseraShowcase/clinic/');
    await expect(page).toHaveURL(new RegExp(`${FR}$`));
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr-CA');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Connexion à votre portail');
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
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sign in to your portal');
});

for (const path of [
  'dashboard',
  'book',
  'records',
  'records/r-cbc',
  'messages',
  'messages/m-exercises',
]) {
  test(`${path} does not scroll sideways`, async ({ page }) => {
    await page.goto(`${FR}${path}`);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
}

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

test.describe('the health record', () => {
  const RECORDS = `${EN}records`;

  test('lists every record and filters by kind', async ({ page }) => {
    await page.goto(RECORDS);
    const list = page.getByRole('main').getByRole('list');
    await expect(list.getByRole('listitem')).toHaveCount(5);
    await expect(page.getByRole('status')).toHaveText('5 records');
    const filter = page.getByRole('grid', { name: 'Show' });
    const lab = filter.getByRole('row', { name: 'Lab result' });
    await expect(lab).toHaveAttribute('aria-selected', 'true');
    await lab.click();
    await expect(lab).toHaveAttribute('aria-selected', 'false');
    await expect(list.getByRole('listitem')).toHaveCount(3);
    await expect(page.getByRole('status')).toHaveText('3 records');

    // One tab stop; the arrow keys move between kinds and Space shows or hides one.
    await expect(lab).toBeFocused();
    for (const kind of ['Imaging', 'Immunization', 'Visit note']) {
      await page.keyboard.press('ArrowRight');
      await expect(filter.getByRole('row', { name: kind })).toBeFocused();
      await page.keyboard.press('Space');
    }
    await expect(page.getByRole('status')).toHaveText('No records match the filter');
    await page.keyboard.press('Home');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('status')).toHaveText('2 records');
  });

  test('opens a lab result with its values, and focus lands on its heading', async ({ page }) => {
    await page.goto(RECORDS);
    await page.getByRole('link', { name: 'Complete blood count' }).click();
    await expect(page).toHaveURL(/records\/r-cbc$/);
    await expect(page).toHaveTitle('Complete blood count · Lakeshore Family Clinic');
    const heading = page.getByRole('heading', { level: 1, name: 'Complete blood count' });
    await expect(heading).toBeFocused();
    const table = page.getByRole('table', { name: 'Values' });
    await expect(table.getByRole('row')).toHaveCount(4);
    await expect(table.getByRole('row', { name: /White blood cells/ })).toContainText(
      '6.2 × 10⁹/L',
    );
    await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link').click();
    await expect(page.getByRole('heading', { level: 1, name: 'Your health record' })).toBeFocused();
  });

  test('every record has its own prerendered page', async ({ request }) => {
    const html = await (await request.get(`${RECORDS}/r-knee-xray/`)).text();
    expect(html).toContain('Left knee X-ray');
    expect(html).toContain('<title>Left knee X-ray · Lakeshore Family Clinic</title>');
  });

  test('numbers follow the French conventions in French', async ({ page }) => {
    await page.goto(`${FR}records/r-cbc`);
    const table = page.getByRole('table', { name: 'Valeurs' });
    await expect(table.getByRole('row', { name: /Globules blancs/ })).toContainText('6,2 × 10⁹/L');
  });

  test('the navigation marks the current page', async ({ page }) => {
    await page.goto(RECORDS);
    const nav = page.getByRole('navigation', { name: 'Portal' });
    await expect(nav.getByRole('link', { name: 'Health record' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await nav.getByRole('link', { name: 'Dashboard' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Hello, Élise' })).toBeFocused();
    await expect(nav.getByRole('link', { name: 'Dashboard' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });
});

test.describe('messages', () => {
  const MESSAGES = `${EN}messages`;

  test('lists threads by latest activity and filters unread ones', async ({ page }) => {
    await page.goto(MESSAGES);
    const threads = page.getByRole('main').getByRole('list').getByRole('listitem');
    await expect(threads).toHaveCount(3);
    await expect(threads.first()).toContainText('Your blood test results');
    await page.getByRole('checkbox', { name: 'Unread only' }).check();
    await expect(threads).toHaveCount(2);
  });

  test('opening a thread marks it read, and the dashboard counts it', async ({ page }) => {
    await page.goto(DASHBOARD);
    await expect(page.getByRole('heading', { name: 'Messages 2 unread' })).toBeVisible();
    await page.getByRole('link', { name: 'Your blood test results' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Your blood test results' }),
    ).toBeFocused();
    await expect(page.getByText('With Dr. Amélie Gagnon, Family physician')).toBeVisible();
    await page
      .getByRole('navigation', { name: 'Portal' })
      .getByRole('link', { name: 'Dashboard' })
      .click();
    await expect(page.getByRole('heading', { name: 'Messages 1 unread' })).toBeVisible();
  });

  test('a reply needs text, then appears at the end of the conversation', async ({ page }) => {
    await page.goto(`${MESSAGES}/m-exercises`);
    const reply = page.getByRole('textbox', { name: 'Reply' });
    await page.getByRole('button', { name: 'Send' }).click();
    await expect(reply).toHaveAccessibleDescription(/Write your message before sending it\./);
    await expect(reply).toHaveAttribute('aria-invalid', 'true');
    await reply.fill('Thanks Marc, I will try them tomorrow.');
    await page.getByRole('button', { name: 'Send' }).click();
    await expect(page.getByText('Message sent.')).toBeVisible();
    await expect(reply).toHaveValue('');
    const messages = page.getByRole('list', { name: 'Conversation' }).getByRole('listitem');
    await expect(messages).toHaveCount(3);
    await expect(messages.last()).toContainText('You');
    await expect(messages.last()).toContainText('Thanks Marc, I will try them tomorrow.');
  });
});

test.describe('booking', () => {
  const BOOK = `${EN}book`;
  const stepHeading = (page: Page, step: number) =>
    page.getByRole('heading', { level: 2, name: new RegExp(`^Step ${String(step)} of 4`) });

  test('books an appointment in four checked steps and shows it on the dashboard', async ({
    page,
  }) => {
    await page.goto(BOOK);
    const next = page.getByRole('button', { name: 'Continue' });

    const stepper = page.getByRole('navigation', { name: 'Booking steps' });
    await expect(stepper.locator('[aria-current="step"]')).toContainText('Who and why');
    await next.click();
    await expect(page.getByRole('group', { name: 'Who do you want to see?' })).toContainText(
      'Choose who you want to see.',
    );
    await expect(stepper.locator('[aria-current="step"]')).toContainText('has errors');
    await expect(page.getByRole('textbox', { name: 'Reason for the visit' })).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    await page.getByRole('radio', { name: 'Dr. Amélie Gagnon, Family physician' }).check();
    await page.getByRole('textbox', { name: 'Reason for the visit' }).fill('Sore throat');
    await next.click();

    await expect(stepHeading(page, 2)).toBeFocused();
    await page.getByRole('button', { name: 'Saturday, February 20, 2027' }).click();
    await expect(page.getByText('No free times that day.')).toBeVisible();
    await page.getByRole('button', { name: 'Wednesday, February 17, 2027' }).click();
    await next.click();
    await expect(page.getByRole('group', { name: /^Time on/ })).toContainText('Choose a time.');
    await page.getByRole('radio', { name: '10:00 AM' }).check();
    await next.click();

    await expect(stepHeading(page, 3)).toBeFocused();
    // Earlier steps are buttons in the stepper; later ones are plain text.
    await expect(stepper.getByRole('button')).toHaveCount(2);
    await stepper.getByRole('button', { name: /Who and why/ }).click();
    await expect(stepHeading(page, 1)).toBeFocused();
    await expect(page.getByRole('textbox', { name: 'Reason for the visit' })).toHaveValue(
      'Sore throat',
    );
    await next.click();
    await next.click();
    await expect(stepHeading(page, 3)).toBeFocused();
    await page.getByRole('radio', { name: 'Video visit' }).check();
    await next.click();

    await expect(stepHeading(page, 4)).toBeFocused();
    await page.getByRole('button', { name: 'Change day and time' }).click();
    await expect(stepHeading(page, 2)).toBeFocused();
    await expect(page.getByRole('radio', { name: '10:00 AM' })).toBeChecked();
    await next.click();
    await next.click();
    await expect(page.getByText('Wednesday, February 17, 10:00 AM')).toBeVisible();
    await page.getByRole('button', { name: 'Book the appointment' }).click();

    await expect(
      page.getByRole('heading', { level: 2, name: 'Your appointment is booked' }),
    ).toBeFocused();
    await page.getByRole('link', { name: 'Go to the dashboard' }).click();
    const nextVisit = page.getByRole('region', { name: 'Next appointment' });
    await expect(nextVisit).toContainText('Wednesday, February 17, 10:00 AM');
    await expect(nextVisit).toContainText('Sore throat');
    await expect(nextVisit).toContainText('Video visit');
  });

  test('a booked time is no longer offered', async ({ page }) => {
    const chooseWednesday = async () => {
      await page.getByRole('radio', { name: /Gagnon/ }).check();
      await page.getByRole('textbox', { name: 'Reason for the visit' }).fill('Follow-up');
      await page.getByRole('button', { name: 'Continue' }).click();
      await page.getByRole('button', { name: 'Wednesday, February 17, 2027' }).click();
    };
    await page.goto(BOOK);
    await chooseWednesday();
    await expect(page.getByRole('radio')).toHaveCount(6);
    await page.getByRole('radio', { name: '10:00 AM' }).check();
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('radio', { name: 'At the clinic' }).check();
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Book the appointment' }).click();
    // Back to the form without a reload: the booking lives in this visit's memory.
    await page
      .getByRole('navigation', { name: 'Portal' })
      .getByRole('link', { name: 'Dashboard' })
      .click();
    await page.getByRole('link', { name: 'Book an appointment' }).click();
    await chooseWednesday();
    await expect(page.getByRole('radio')).toHaveCount(5);
    await expect(page.getByRole('radio', { name: '10:00 AM' })).toHaveCount(0);
  });

  for (const mode of ['light', 'dark']) {
    test(`the booking steps have no axe violations in ${mode} mode`, async ({ page }) => {
      await page.addInitScript((saved) => localStorage.setItem('showcase.mode', saved), mode);
      await page.goto(BOOK);
      await page.getByRole('button', { name: 'Continue' }).click();
      await expectNoAxeViolations(page);
      await page.getByRole('radio', { name: /Gagnon/ }).check();
      await page.getByRole('textbox', { name: 'Reason for the visit' }).fill('Check-up');
      await page.getByRole('button', { name: 'Continue' }).click();
      await page.getByRole('button', { name: 'Wednesday, February 17, 2027' }).click();
      await expectNoAxeViolations(page);
    });
  }
});

test.describe('sign-in', () => {
  test('signs in with a one-time code, and the masthead follows the session', async ({ page }) => {
    await page.goto(EN);
    const masthead = page.getByRole('banner');
    await expect(masthead.getByRole('link', { name: 'Sign in' })).toBeVisible();
    await expect(masthead.getByRole('button', { name: 'Sign out' })).toBeHidden();

    const email = page.getByRole('textbox', { name: 'Email address' });
    await expect(email).toHaveValue('elise.tremblay@example.com');
    await email.fill('elise');
    await page.getByRole('button', { name: 'Send me a code' }).click();
    await expect(email).toHaveAccessibleDescription(
      /Enter an email address like name@example\.com\./,
    );
    await email.fill('elise.tremblay@example.com');
    await page.getByRole('button', { name: 'Send me a code' }).click();

    await expect(page.getByRole('heading', { level: 1, name: 'Enter your code' })).toBeFocused();
    await expect(page.getByText('We sent a 6-digit code to e•••@example.com.')).toBeVisible();
    const code = page.getByRole('textbox', { name: 'One-time code' });
    await expect(code).toHaveAttribute('autocomplete', 'one-time-code');
    await code.fill('111111');
    await page.getByRole('button', { name: 'Sign in', exact: true }).last().click();
    await expect(code).toHaveAccessibleDescription(/That code is not right\./);
    await code.fill('246 810');
    await page.getByRole('main').getByRole('button', { name: 'Sign in' }).click();

    await expect(page).toHaveURL(/dashboard$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Hello, Élise' })).toBeFocused();
    await expect(masthead).toContainText('Élise Tremblay');
    await expect(masthead.getByRole('link', { name: 'Sign in' })).toBeHidden();

    await page.reload();
    await expect(masthead.getByRole('button', { name: 'Sign out' })).toBeVisible();
    await masthead.getByRole('button', { name: 'Sign out' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Sign in to your portal' }),
    ).toBeVisible();
    await expect(masthead.getByRole('link', { name: 'Sign in' })).toBeVisible();
  });

  for (const mode of ['light', 'dark']) {
    test(`the sign-in steps have no axe violations in ${mode} mode`, async ({ page }) => {
      await page.addInitScript((saved) => localStorage.setItem('showcase.mode', saved), mode);
      await page.goto(EN);
      await expectNoAxeViolations(page);
      await page.getByRole('button', { name: 'Send me a code' }).click();
      await page.getByRole('button', { name: 'Sign in', exact: true }).last().click();
      await expectNoAxeViolations(page);
    });
  }
});

const PAGES = [
  '',
  'dashboard',
  'book',
  'records',
  'records/r-cbc',
  'messages',
  'messages/m-exercises',
  'accessibility',
];

test.describe('axe on every page', () => {
  for (const [language, base] of [
    ['English', EN],
    ['French', FR],
  ] as const) {
    for (const mode of ['light', 'dark']) {
      for (const path of PAGES) {
        test(`${language} /${path} in ${mode} mode`, async ({ page }) => {
          await page.addInitScript((saved) => localStorage.setItem('showcase.mode', saved), mode);
          await page.goto(`${base}${path}`);
          await expect(page.locator('html')).toHaveAttribute('data-tes-mode', mode);
          await expectNoAxeViolations(page);
        });
      }
    }
  }
});

test('the accessibility statement is linked from every page', async ({ page }) => {
  await page.goto(`${EN}records`);
  await page.getByRole('contentinfo').getByRole('link', { name: 'Accessibility' }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Accessibility statement' }),
  ).toBeFocused();
  await expect(page.getByRole('link', { name: 'open an issue on GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/brunogutierre/TesseraShowcase/issues',
  );
});
