// @ts-check
// Home signature: the Bekci figure in the proof ledger.
const { test, expect } = require('@playwright/test');

const HOMES = [
  { path: '/', lang: 'en', figure: '7,565 / 123 / 6', words: /would have asked.*would have denied/ },
  { path: '/tr/', lang: 'tr', figure: '7.565 / 123 / 6', words: /sorulurdu.*engellenirdi/ },
];

for (const home of HOMES) {
  test.describe(`Home signature (${home.lang})`, () => {
    test('the proof ledger carries the Bekci figure and links to its source', async ({ page }) => {
      await page.goto(home.path);
      const entries = page.locator('.home-hero .ledger a');
      await expect(entries).toHaveCount(3);
      const bekci = entries.nth(1);
      await expect(bekci.locator('b')).toHaveText(home.figure);
      await expect(bekci.locator('span')).toContainText(home.words);
      await expect(bekci).toHaveAttribute('href', 'https://github.com/mtbagatur/bekci#readme');
      // Leaves the site, so it opens a new tab and says so to assistive technology.
      await expect(bekci).toHaveAttribute('target', '_blank');
      expect((await bekci.getAttribute('rel')).split(/\s+/)).toContain('noopener');
      await expect(bekci).toHaveAttribute('aria-describedby', 'newtab-hint');
      await expect(page.locator('.home-hero .ledger')).not.toContainText(/25[,.]000/);
    });
  });
}
