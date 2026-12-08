// @ts-check
// The home pages say where Taha works from at city level, with the time zone remote teams need; no coordinates, no wake-up time.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const COORDINATES = /\d+\.\d+\s*°\s*[NSEWKGBD]\b/;

for (const [p, line] of [['/', 'Bursa, Türkiye · UTC+3'], ['/tr/', 'Bursa · UTC+3']]) {
  test(`the location line on ${p} names the city and time zone only`, async ({ page }) => {
    await page.goto(p);
    await expect(page.locator('main .eyebrow').first()).toHaveText(line);
    expect(await page.locator('body').innerText()).not.toMatch(COORDINATES);
  });
}

test('the published home-card template carries no coordinates either', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'og-home.html'), 'utf8');
  expect(html).not.toMatch(COORDINATES);
});
