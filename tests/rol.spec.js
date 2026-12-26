// @ts-check
// The role game (/curiosity/role/): nine stones, three roles.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const PAGES = [
  { path: '/curiosity/role/', home: '/', h1: 'Which role will you take today?', intro: 'As a child I would gather my siblings and shoot films. I handed out the roles.',
    roles: ['ArcherShoot with your breath', 'MasonBuild the bridge', 'SentryCheck the command'], back: '↶ Change role',
    mason: ['Lay two stones', 'Set the keystone', 'The same stones, in a different order.', 'Curiosity · What makes a bridge? →'],
    sentry: ['Stop', 'You stopped it. The archive is still there.', 'Bekçi · 223 decisions in 8 days →'],
    archer: ['Draw the bow', 'Let go', /^The arrow is (in|above) the centre\.$/, 'Go to Kiriş →', 'https://kiris.tahabagatur.com/en/', 'Again'] },
  { path: '/tr/curiosity/role/', home: '/tr/', h1: 'Bugün hangi rolü alırsın?', intro: 'Çocukken kardeşlerimi toplar, film çekerdim. Rolleri ben dağıtırdım.',
    roles: ['OkçuNefesle ok at', 'TaşçıKöprüyü kur', 'NöbetçiKomutu denetle'], back: '↶ Rol değiştir',
    mason: ['İki taş koy', 'Kilidi yerleştir', 'Taşlar aynı, düzen farklı.', 'Merak · Yığını köprü yapan ne? →'],
    sentry: ['Durdur', 'Durdurdun. Arşiv yerinde.', 'Bekçi · 8 günde 223 karar →'],
    archer: ['Yayı ger', 'Oku bırak', /^Ok merkez(de|in üstünde)\.$/, 'Kiriş’e geç →', 'https://kiris.tahabagatur.com/', 'Tekrar'] },
];

for (const pg of PAGES) {
  test(`${pg.path}: reached from the home page; three roles, each played to its end with the keyboard or the mouse, each ending on a real page`, async ({ page }) => {
    test.setTimeout(40000);
    const noise = [];
    page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) noise.push(`${m.type()}: ${m.text()}`); });
    page.on('pageerror', (e) => noise.push(`pageerror: ${e.message}`));
    page.on('response', (r) => { if (r.status() >= 400) noise.push(`HTTP ${r.status()} ${r.url()}`); });
    await page.goto(pg.home);
    await page.locator('#agents a.btn').click();
    await expect(page).toHaveURL(new RegExp(`${pg.path}$`));
    await expect(page.locator('h1')).toHaveText(pg.h1);
    await expect(page.locator('.intro p')).toHaveText(pg.intro);
    const roles = page.locator('.roles button');
    await expect(roles).toHaveText(pg.roles);
    await expect(page.locator('#stones > g')).toHaveCount(9);
    const act = (name) => page.locator('#actions').getByRole('button', { name, exact: true });

    // Mason: four pairs and the keystone.
    await roles.nth(1).click();
    await expect(page.locator('.roles')).toBeHidden();
    for (let i = 0; i < 4; i++) await act(pg.mason[0]).click();
    await act(pg.mason[1]).click();
    await expect(page.locator('#cue')).toHaveText(pg.mason[2]);
    await expect(page.locator('#actions a')).toHaveText(pg.mason[3]);
    await expect(page.locator('#actions a')).toHaveAttribute('href', `${pg.home}curiosity/order/`);
    await page.getByRole('button', { name: pg.back }).click();
    await expect(roles).toHaveCount(3);
    await expect(roles.first()).toBeVisible();

    // Sentry, by keyboard: the first choice has the focus.
    await roles.nth(2).focus();
    await page.keyboard.press('Enter');
    await expect(act(pg.sentry[0])).toBeFocused();
    await expect(page.locator('#cue code')).toHaveCount(1);
    await page.keyboard.press('Enter');
    await expect(page.locator('#cue')).toHaveText(pg.sentry[1]);
    await expect(page.locator('#actions a')).toHaveText(pg.sentry[2]);
    const note = await page.locator('#actions a').getAttribute('href');
    expect(note).toBe(`${pg.home}notes/bekci-agent-security`);
    expect((await page.request.get(note)).status()).toBe(200);
    await page.getByRole('button', { name: pg.back }).click();

    // Archer: draw, wait for the breath, let go.
    await roles.nth(0).click();
    await act(pg.archer[0]).click();
    await act(pg.archer[1]).click();
    await expect(page.locator('#cue')).toHaveText(pg.archer[2]);
    await expect(page.locator('#actions a')).toHaveText(pg.archer[3]);
    await expect(page.locator('#actions a')).toHaveAttribute('href', pg.archer[4]);
    await expect(act(pg.archer[5])).toBeVisible();
    expect(noise).toEqual([]);
  });

  for (const scheme of ['light', 'dark']) {
    test(`${pg.path}: no accessibility findings in the middle of a role (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: /** @type {'light'|'dark'} */ (scheme), reducedMotion: 'reduce' });
      await page.goto(pg.path);
      await page.locator('.roles button').nth(2).click();
      await expect(page.locator('#cue code')).toHaveCount(1);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });
  }

  test(`${pg.path}: fits a 320px touch screen, with finger-sized choices at every step`, async ({ browser, baseURL }) => {
    test.setTimeout(40000); // five taps, each waiting for the stones to settle
    const context = await browser.newContext({ baseURL, viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: true });
    const page = await context.newPage();
    await page.goto(pg.path);
    const check = async (step) => {
      const m = await page.evaluate(() => ({
        extra: document.documentElement.scrollWidth - innerWidth,
        small: [...document.querySelectorAll('main button, main a')].filter((el) => el.getClientRects().length).map((el) => { const r = el.getBoundingClientRect(); return [el.textContent.trim().slice(0, 20), Math.round(r.width), Math.round(r.height)]; }).filter(([, w, h]) => w < 44 || h < 44),
      }));
      expect(m.extra, `${step}: sideways scroll`).toBeLessThanOrEqual(0);
      expect(m.small, `${step}: small targets`).toEqual([]);
    };
    await check('roles');
    await page.locator('.roles button').nth(1).tap();
    await check('mason');
    for (let i = 0; i < 5; i++) await page.locator('#actions .btn').first().tap();
    await expect(page.locator('#actions a')).toBeVisible();
    await check('result');
    await context.close();
  });

  test(`${pg.path}: without JavaScript the page keeps its headline and shows no dead buttons`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto(pg.path);
    await expect(page.locator('h1')).toHaveText(pg.h1);
    await expect(page.locator('.roles button').first()).toBeHidden();
    await context.close();
  });
}
