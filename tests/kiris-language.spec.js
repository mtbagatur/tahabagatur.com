// @ts-check
const { test, expect } = require('@playwright/test');

for (const [locale, lang, target, draw] of [
  ['tr-TR', 'tr', 'Hedef: Siftah Taşı', 'Nefes alınıyor'],
  ['en-GB', 'en', 'Target: First Stone', 'Breathe in'],
]) {
  test.describe(`Kiriş ${locale}`, () => {
    test.use({ locale });
    test('language, draw and sound controls work under the site CSP', async ({ page }) => {
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
      const response = await page.goto('/kiris/');
      expect(response.status()).toBe(200);
      expect(response.headers()['content-security-policy']).toContain("default-src 'self'");
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('#targetStoneText')).toContainText(target);
      await expect(page.locator('script')).toHaveCount(1);
      await expect(page.locator('script')).toHaveAttribute('src', '/kiris/kiris.js?v=20261209nefes');
      await page.locator('#locationToggleBtn').click();
      await expect(page.locator('#locationLabel')).toHaveText('Elazığ');
      await page.keyboard.down('Space');
      await expect(page.locator('#guideMain')).toContainText(draw);
      await page.keyboard.press('Escape');
      await page.keyboard.up('Space');
      await expect(page.locator('#arrowCountText')).toHaveText('1 / 10');
      await page.locator('#soundToggleBtn').click();
      await expect(page.locator('#soundToggleBtn')).toHaveAttribute('aria-pressed', 'false');
      await page.locator('#languageToggleBtn').click();
      const selected = lang === 'tr' ? 'en' : 'tr';
      await expect(page.locator('html')).toHaveAttribute('lang', selected);
      await page.reload();
      await expect(page.locator('html')).toHaveAttribute('lang', selected);
      await expect(page.locator('#soundToggleBtn')).toHaveAttribute('aria-pressed', 'false');
      expect(errors).toEqual([]);
    });
  });
}
