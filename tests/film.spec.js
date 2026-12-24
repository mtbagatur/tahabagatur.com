// @ts-check
const { test, expect } = require('@playwright/test');

const ORIGIN = 'https://tahabagatur.com';

for (const [lang, path, home, locale, start] of [
  ['en', '/film/algorithm/', '/curiosity/', 'en_US', 'Play'],
  ['tr', '/tr/film/algorithm/', '/tr/curiosity/', 'tr_TR', 'Oynat'],
]) {
  test(`film ${path}: sharing metadata, playback and a way home, under the site security policy`, async ({ page }) => {
    const noise = [];
    page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) noise.push(m.text()); });
    page.on('pageerror', (e) => noise.push(e.message));
    // Leaving the curiosity page cuts off a picture still on its way; that is the browser tidying up, not a fault.
    page.on('requestfailed', (r) => { if (r.failure()?.errorText !== 'net::ERR_ABORTED') noise.push(`failed ${r.url()} ${r.failure()?.errorText}`); });

    const res = await page.goto(path);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-security-policy']).toContain("default-src 'self'");
    await page.waitForSelector('html[data-ready]');
    await expect(page.locator('html')).toHaveAttribute('lang', lang);

    const content = (sel) => page.locator(sel).getAttribute('content');
    expect(await content('meta[property="og:title"]')).toBe(await page.title());
    expect(await content('meta[property="og:url"]')).toBe(ORIGIN + path);
    expect(await content('meta[property="og:locale"]')).toBe(locale);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', ORIGIN + path);
    const card = await page.request.get((await content('meta[property="og:image"]')).replace(ORIGIN, ''));
    expect(card.status()).toBe(200);

    // The film's own faces are loaded (a blocked font would fall back silently).
    const loaded = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family));
    expect(loaded).toEqual(expect.arrayContaining(['Fr', 'Pm', 'Ar']));

    await expect(page.locator('#bStart')).toContainText(start);
    await page.locator('#bStart').click();
    await expect.poll(() => page.evaluate(() => window.__film.t)).toBeGreaterThan(0.5);
    await page.keyboard.press('Space');

    // The last frame links back to the curiosity page in the film's language.
    await page.evaluate(() => window.__film.seek(77.9));
    await expect(page.locator('#home')).toHaveAttribute('href', home);
    await page.locator('#home').click();
    await expect.poll(() => new URL(page.url()).pathname).toBe(home);
    await page.locator(`#film a[href="${path}"]`).click();
    await page.waitForSelector('html[data-ready]');

    expect(noise).toEqual([]);
  });
}

test('the film language button switches text, address and home link together', async ({ page }) => {
  await page.goto('/film/algorithm/');
  await page.waitForSelector('html[data-ready]');
  await page.locator('#bLang').click();
  await expect(page).toHaveURL(/\/tr\/film\/algorithm\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
  await expect(page.locator('#home')).toHaveAttribute('href', '/tr/curiosity/');
});
