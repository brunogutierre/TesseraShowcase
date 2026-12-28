import { expect, test } from './fixtures';

test('the page describes itself for link previews, and the card image is served', async ({
  page,
  request,
}) => {
  await page.goto('');
  const meta = (property: string) =>
    page.locator(`meta[property="${property}"]`).getAttribute('content');

  expect(await meta('og:title')).toBe('Northvale Bank · Tessera React demo');
  const image = await meta('og:image');
  expect(image).toBe('https://brunogutierre.github.io/TesseraShowcase/bank/social-card.png');

  // The production URL points at this build's file; check it locally.
  const response = await request.get('social-card.png');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toBe('image/png');
});
