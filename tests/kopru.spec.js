// @ts-check
// The stones on the home pages: a pile that becomes a bridge, standing on the day ruler.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const HOMES = [
  { path: '/', lang: 'en', pile: 'Touch the orange stone.', bridge: 'The same stones, in a different order.', stands: 'Your bridge is standing.', math: '9 × 20° = 180°. The load goes down from stone to stone.', again: 'Build again', stone: 'Pick up the orange stone and build the bridge', nojs: 'Arranging the stones needs JavaScript.', show: 'Show the math of the arch' },
  { path: '/tr/', lang: 'tr', pile: 'Turuncu taşa dokun.', bridge: 'Taşlar aynı. Düzen farklı.', stands: 'Köprün duruyor.', math: '9 × 20° = 180°. Yük taştan taşa iner.', again: 'Baştan kur', stone: 'Turuncu taşı al, köprüyü kur', nojs: 'Taşları dizmek için JavaScript gerekir.', show: 'Kemerin matematiğini göster' },
];

const state = (page) => page.locator('#yer');
const built = (page) => expect(state(page)).toHaveAttribute('data-durum', 'kopru', { timeout: 9000 });
const centre = async (page) => { const b = await page.locator('#tas').boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
/** Collects everything a visitor's console would show. */
const listen = (page) => {
  const noise = [];
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) noise.push(`${m.type()}: ${m.text()}`); });
  page.on('pageerror', (e) => noise.push(`pageerror: ${e.message}`));
  page.on('response', (r) => { if (r.status() >= 400) noise.push(`HTTP ${r.status()} ${r.url()}`); });
  page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1') && !r.url().startsWith('data:')) noise.push(`outside request: ${r.url()}`); });
  return noise;
};

for (const home of HOMES) {
  test.describe(`The bridge (${home.lang})`, () => {
    test('a click on the orange stone builds it; it is still standing after a reload; "build again" brings the pile back', async ({ page }) => {
      test.setTimeout(40000);
      const noise = listen(page);
      const response = await page.goto(home.path);
      expect(response.headers()['content-security-policy']).toContain("script-src 'self'");
      await expect(state(page)).toHaveAttribute('data-durum', 'yigin');
      await expect(page.locator('#soz')).toHaveText(home.pile);
      await expect(page.locator('#bastan')).toBeHidden();
      await page.mouse.click(...await centre(page));
      await expect(state(page)).toHaveAttribute('data-durum', 'kuruluyor');
      await built(page);
      await expect(page.locator('#soz')).toHaveText(home.bridge);
      await expect(page.locator('#olcu')).toHaveText(home.math);
      await expect(page.getByRole('button', { name: home.again })).toBeVisible();
      // Nine stones, and the two feet of the arch push outwards: the numbers on the page are the numbers of the drawing.
      expect(await page.evaluate(() => window.__kopru.stones.length)).toBe(9);
      // Remembered on this device only, with no cookie.
      expect(await page.evaluate(() => Object.keys(localStorage))).toContain('tb-kopru');
      expect(await page.context().cookies()).toEqual([]);
      await page.reload();
      await built(page);
      await expect(page.locator('#soz')).toHaveText(home.stands);
      await page.getByRole('button', { name: home.again }).click();
      await expect(state(page)).toHaveAttribute('data-durum', 'yigin', { timeout: 9000 });
      await expect(page.locator('#soz')).toHaveText(home.pile);
      await expect(page.locator('#bastan')).toBeHidden();
      expect(await page.evaluate(() => localStorage.getItem('tb-kopru'))).toBeNull();
      expect(noise).toEqual([]);
    });

    test('dragging the orange stone with the mouse builds it', async ({ page }) => {
      await page.goto(home.path);
      const [x, y] = await centre(page);
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x - 30, y - 60, { steps: 8 });
      await expect(state(page)).toHaveAttribute('data-durum', 'kuruluyor');
      await page.mouse.move(x - 60, y - 110, { steps: 8 });
      await page.mouse.up();
      await built(page);
      await expect(page.locator('#soz')).toHaveText(home.bridge);
    });

    test('a finger builds it: one tap, or a drag that does not scroll the page away', async ({ browser, baseURL }) => {
      test.setTimeout(40000);
      const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
      const page = await context.newPage();
      await page.goto(home.path);
      await page.locator('#tas').tap();
      await built(page);
      await page.locator('#bastan').tap();
      await expect(state(page)).toHaveAttribute('data-durum', 'yigin', { timeout: 9000 });
      // A drag with a real touch sequence: the page stays where it was.
      const [x, y] = await centre(page);
      const cdp = await context.newCDPSession(page);
      const touch = (type, px, py) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: px, y: py }] });
      await touch('touchStart', x, y);
      for (let i = 1; i <= 8; i++) await touch('touchMove', x - 5 * i, y - 12 * i);
      await touch('touchEnd', 0, 0);
      await built(page);
      expect(await page.evaluate(() => scrollY)).toBe(0);
      await context.close();
    });

    test('the keyboard builds it: Tab reaches the stone by its name, Enter lays the stones, and reduced motion skips the show', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(home.path);
      const stone = page.getByRole('button', { name: home.stone });
      await expect(stone).toHaveAccessibleDescription(home.pile);
      // From the top of the page the stone is the first stop inside the main part.
      await page.locator('header .lang').focus();
      await page.keyboard.press('Tab');
      await expect(stone).toBeFocused();
      const outline = await stone.evaluate((el) => getComputedStyle(el).outlineStyle);
      expect(outline).not.toBe('none');
      await page.keyboard.press('Enter');
      await built(page);
      await expect(page.locator('#soz')).toHaveText(home.bridge);
      // The sentence is announced: it lives in a status region.
      await expect(page.getByRole('status').filter({ hasText: home.bridge })).toHaveCount(1);
      await page.getByRole('button', { name: home.again }).focus();
      await page.keyboard.press('Space');
      await expect(state(page)).toHaveAttribute('data-durum', 'yigin', { timeout: 9000 });
    });

    for (const width of [320, 390, 768, 1024, 1440]) {
      test(`the stones stand on the ruler and inside it at ${width}px, as a pile and as a bridge`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.setViewportSize({ width, height: 900 });
        await page.goto(home.path);
        await page.evaluate(() => document.fonts.ready);
        const measure = () => page.evaluate(() => {
          const rule = document.querySelector('.acilis .gun-rule').getBoundingClientRect();
          const o = window.__kopru.olcu();
          const stone = document.querySelector('#tas').getBoundingClientRect();
          return { ground: o.gy - rule.bottom, left: o.cx - 160 * o.s - rule.left, right: rule.right - (o.cx + 160 * o.s), stoneLeft: stone.left - rule.left, stoneRight: rule.right - stone.right, extra: document.documentElement.scrollWidth - innerWidth };
        });
        const pile = await measure();
        // The ruler's line is the ground line: not a pixel between them.
        expect(Math.abs(pile.ground), 'ground line on the ruler line').toBeLessThanOrEqual(1);
        expect(pile.stoneLeft).toBeGreaterThanOrEqual(0);
        expect(pile.stoneRight).toBeGreaterThanOrEqual(0);
        expect(pile.extra).toBeLessThanOrEqual(0);
        await page.locator('#tas').click();
        await built(page);
        const bridge = await measure();
        expect(Math.abs(bridge.ground), 'ground line on the ruler line').toBeLessThanOrEqual(1);
        // Both feet of the arch (outer radius 160 units) are on the ruler.
        expect(bridge.left, 'left foot on the ruler').toBeGreaterThanOrEqual(0);
        expect(bridge.right, 'right foot on the ruler').toBeGreaterThanOrEqual(0);
        expect(bridge.extra).toBeLessThanOrEqual(0);
      });
    }

    test('the dashed route leaves the rose, waits while the stones move and then crosses the bridge', async ({ page }) => {
      await page.goto(home.path);
      const route = page.locator('.rota-kat .rota');
      await expect(route).toHaveAttribute('d', /^M[\d.-]+ [\d.-]+C/);
      const starts = await page.evaluate(() => {
        const p = document.querySelector('.harita .port').getBoundingClientRect(), b = document.querySelector('.ust-blok').getBoundingClientRect();
        const m = document.querySelector('.rota').getAttribute('d').match(/^M([\d.-]+) ([\d.-]+)/);
        return [Math.abs(+m[1] - (p.left + p.width / 2 - b.left)), Math.abs(+m[2] - (p.top + p.height / 2 - b.top))];
      });
      expect(Math.max(...starts), 'the route starts at the centre of the rose').toBeLessThanOrEqual(1);
      const toStone = await route.getAttribute('d');
      expect(toStone).not.toContain('A');
      await page.locator('#tas').click();
      await expect(page.locator('.rota-kat')).toHaveClass(/sus/);
      await built(page);
      await expect(page.locator('.rota-kat')).not.toHaveClass(/sus/);
      // Over the bridge the route is an arc.
      await expect(route).toHaveAttribute('d', /A[\d.]+ [\d.]+ 0 0 0 /);
      // Decoration only: it never catches a click and is not read out.
      expect(await page.locator('.rota-kat').evaluate((el) => getComputedStyle(el).pointerEvents)).toBe('none');
      await expect(page.locator('.rota-kat')).toHaveAttribute('aria-hidden', 'true');
    });

    test('the stones follow the theme button, and the page stays accessible with the bridge up in both themes', async ({ page }) => {
      test.setTimeout(40000);
      await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
      await page.goto(home.path);
      await page.locator('#tas').click();
      await built(page);
      await page.waitForFunction(() => !document.querySelector('.duz [data-sol]'));
      const paint = () => page.evaluate(() => /** @type {HTMLCanvasElement} */ (document.querySelector('#tuval')).toDataURL());
      const day = await paint();
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      await page.locator('header .tema').click();
      await expect(page.locator('html')).toHaveClass(/is-dark/);
      await expect.poll(paint).not.toBe(day);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      await expect(state(page)).toHaveAttribute('data-durum', 'kopru');
      // Standing, the stone is still a button: it shows the math again, and says so by name.
      await expect(page.locator('#tas')).toHaveAccessibleName(home.show);
    });

    test('without JavaScript the page says so in one line and shows no dead stone', async ({ browser, baseURL }) => {
      const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
      const page = await context.newPage();
      await page.goto(home.path);
      await expect(page.locator('#olcu noscript')).toBeVisible();
      expect((await page.locator('#olcu').innerText()).trim()).toBe(home.nojs);
      await expect(page.locator('#tas')).toBeHidden();
      await expect(page.locator('#soz')).toBeHidden();
      await expect(page.locator('#bastan')).toBeHidden();
      await expect(page.locator('.acilis h1')).toBeVisible();
      await expect(page.locator('#curiosity .yollar a')).toHaveCount(3);
      await context.close();
    });

    test('a printed page leaves the stones and the route out', async ({ page }) => {
      await page.goto(home.path);
      await page.emulateMedia({ media: 'print' });
      for (const sel of ['#tuval', '#tas', '.rota-kat', '.harita']) await expect(page.locator(sel), sel).toBeHidden();
      await expect(page.locator('.acilis h1')).toBeVisible();
    });
  });
}

test('the stones script is first-party and loads only on the two home pages', async ({ page }) => {
  for (const [path, expected] of [['/', 1], ['/tr/', 1], ['/work/', 0], ['/curiosity/', 0], ['/curiosity/order/', 0], ['/curiosity/role/', 0], ['/notes/', 0]]) {
    await page.goto(path);
    for (const file of ['kopru.js', 'ana.js', 'ana.css']) {
      await expect(page.locator(`script[src^="/assets/${file}"], link[href^="/assets/${file}"]`), `${file} on ${path}`).toHaveCount(expected);
    }
  }
});
