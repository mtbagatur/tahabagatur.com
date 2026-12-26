// @ts-check
// /curiosity/order/: the seven things to try, up to the end of each.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const PAGES = ['/curiosity/order/', '/tr/curiosity/order/'];
const STOPS = ['bread', 'tens', 'keys', 'circle', 'rooms', 'state', 'ages'];
const tr = (p) => p.startsWith('/tr/');

test.beforeEach(async ({ page }) => {
  page.on('pageerror', (e) => { throw e; });
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

const playAll = async (page) => {
  for (let i = 0; i < 3; i++) await page.locator('.isle').nth(i).click();
  await page.locator('#onlu-1').click();
  for (let i = 0; i < 3; i++) await page.locator('.anahtar').nth(i).click();
  await page.locator('.bakla').first().click();
  await page.locator('#daire-sonra').click();
  await page.locator('#oda-duvar').click();
  await page.locator('.parca-k').first().click();
  await page.locator('#gorev-1').click();
  for (let i = 0; i < 3; i++) await page.locator('#kemer-gec').click();
};

for (const p of PAGES) {
  test(`${p}: every stop has its lesson, today and a worked answer; the first walk leads here`, async ({ page }) => {
    await page.goto(p.replace('order/', ''));
    await page.locator('.kapi-yol a').click();
    await expect(page).toHaveURL(new RegExp(`${p}$`));
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.locator('main section[id]').evaluateAll((els) => els.map((e) => e.id))).toEqual(STOPS);
    expect(await page.locator('.yol a').evaluateAll((els) => els.map((a) => a.getAttribute('href')))).toEqual(STOPS.map((s) => `#${s}`));
    for (const id of STOPS) {
      const s = page.locator(`#${id}`);
      await expect(s.locator('.ders')).toHaveCount(1);
      await expect(s.locator('.bugun')).toContainText(tr(p) ? 'Bugün:' : 'Today:');
      await expect(s.locator('.kaynak a[target="_blank"]')).toHaveCount({ tens: 2, keys: 3, circle: 2, rooms: 2, state: 0 }[id] ?? 1);
      await s.locator('summary').click();
      await expect(s.locator('details p').first()).toBeVisible();
    }
    await expect(page.locator('.gecis')).toHaveCount(6);
    expect(await page.locator('.gecis p').evaluateAll((els) => els.every((e) => e.textContent.endsWith('?')))).toBe(true);
  });

  test(`${p}: one person runs out of day, six people make bread`, async ({ page }) => {
    await page.goto(p);
    const jobs = page.locator('.isle'), svg = page.locator('.ekmek');
    for (const i of [0, 0, 1, 2, 3]) await jobs.nth(i).click({ force: true });
    await expect(page.locator('.isle.bitti')).toHaveCount(3);
    await expect(svg).toHaveClass(/aksam/);
    await page.locator('#ekmek-cagir').click();
    await expect(page.locator('.isle.bitti')).toHaveCount(6);
    await expect(svg).toHaveClass(/komsulu/);
    await page.locator('#ekmek-bastan').click();
    await expect(page.locator('.isle.bitti')).toHaveCount(0);
  });

  test(`${p}: the lines that are drawn are the lines that are counted`, async ({ page }) => {
    await page.goto(p);
    const count = () => page.locator('.onlu .hat').evaluate((e) => e.getAttribute('d').split('M').length - 1);
    await expect(page.locator('.onlu circle')).toHaveCount(100);
    for (const [i, n] of [[0, 4950], [1, 495], [2, 325]]) {
      await page.locator(`#onlu-${i}`).click();
      expect(await count()).toBe(n);
      await expect(page.locator('.onlu text')).toContainText(n.toLocaleString(tr(p) ? 'tr-TR' : 'en-US'));
    }
    await expect(page.locator('.onlu circle.son')).toHaveCount(20); // ten tents of eight
  });

  test(`${p}: the road opens for all three keys and for nothing less, by keyboard too`, async ({ page }) => {
    await page.goto(p);
    const keys = page.locator('.anahtar'), svg = page.locator('.kilit'), now = [0, 0, 0];
    for (const i of [0, 1, 0, 2, 0, 1, 0, 1, 0]) { // walks through the eight positions
      await keys.nth(i).focus(); await page.keyboard.press('Space'); now[i] ^= 1;
      const go = await svg.evaluate((e) => e.classList.contains('yuruyor'));
      expect(go).toBe(now.join('') === '111');
    }
  });

  test(`${p}: a weakness goes round the circle from any link and comes back`, async ({ page }) => {
    await page.goto(p);
    const next = page.locator('#daire-sonra'), weak = page.locator('.bakla.zayif');
    for (const first of [0, 5]) {
      await page.locator('.bakla').nth(first).click();
      await expect(weak).toHaveCount(1);
      for (let n = 2; n <= 8; n++) { await next.click(); await expect(weak).toHaveCount(n); }
      await next.click();
      await expect(page.locator('#daire-durum')).toContainText(tr(p) ? 'başladığı yere' : 'where it began');
      await expect(next).toHaveAttribute('aria-disabled', 'true');
    }
  });

  test(`${p}: a change reaches twelve parts without walls and four with them`, async ({ page }) => {
    await page.goto(p);
    const part = page.locator('.parca-k').nth(6), look = page.locator('.parca-k.bak');
    await part.click(); await expect(look).toHaveCount(12);
    await page.locator('#oda-duvar').click(); await expect(look).toHaveCount(0);
    await part.click(); await expect(look).toHaveCount(4);
  });

  test(`${p}: each job passes through its own hands and ends with a person`, async ({ page }) => {
    await page.goto(p);
    const been = () => page.locator('.makam.gecti').evaluateAll((els) => els.map((e) => e.getAttribute('data-k')));
    for (const [i, hands] of /** @type {[number, string[]][]} */ ([[0, ['ben', 'lala', 'kurmay', 'ulak']], [1, ['ben', 'lala', 'bekci']], [2, ['ben', 'lala', 'tugra']]])) {
      await page.locator(`#gorev-${i}`).click();
      expect(await been()).toEqual(hands);
    }
    await page.locator('#bekci-cik').click(); // nobody at the gate: the command never comes back to a person
    await page.locator('#gorev-1').click();
    expect(await been()).toEqual(['ben', 'lala']);
    await expect(page.locator('#devlet-durum')).toContainText(tr(p) ? 'silindi' : 'gone');
  });

  test(`${p}: the bridge falls after three generations, with every stone still there`, async ({ page }) => {
    await page.goto(p);
    const svg = page.locator('.kemer'), at = () => page.locator('.kama').evaluateAll((els) => els.map((e) => e.style.transform));
    const built = await at();
    for (let i = 1; i <= 3; i++) { await page.locator('#kemer-gec').click(); await expect(svg).toHaveAttribute('data-kusak', String(i)); }
    await expect(page.locator('.kama')).toHaveCount(11);
    expect(await at()).not.toEqual(built);
    await page.locator('#kemer-diz').click();
    expect(await at()).toEqual(built);
  });

  test(`${p}: without the script the stories and the drawings are there, and no dead buttons`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(p);
    await expect(page.locator('main button:visible')).toHaveCount(0);
    await expect(page.locator('.dene svg:visible')).toHaveCount(7);
    await expect(page.locator('.onlu text')).toContainText('495');
    for (const s of await page.locator('.son summary').all()) await s.click();
    expect(await page.locator('.son details p:visible').count()).toBeGreaterThan(28);
    await context.close();
  });

  for (const scheme of /** @type {const} */ (['light', 'dark'])) {
    test(`${p}: no accessibility findings once everything has been played (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      await page.goto(p);
      await playAll(page);
      for (const s of await page.locator('summary').all()) await s.click();
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });
  }

  test(`${p}: nothing spills over and the drawings stay finger-sized on a 320px touch screen`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width: 320, height: 700 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(p);
    await page.evaluate(() => document.fonts.ready);
    const m = await page.evaluate(() => {
      const w = innerWidth, box = (e) => e.getBoundingClientRect();
      const spill = [...document.querySelectorAll('main text, main p, main h1, main h2, main button, main a')].filter((e) => { const r = box(e); return r.width && (r.right > w + 0.5 || r.left < -0.5); }).map((e) => e.textContent.trim().slice(0, 30));
      const small = [...document.querySelectorAll('main .isle, main .anahtar, main .bakla, main .parca-k, main .dugmeler button')].map((e) => { const r = box(e); return Math.min(r.width, r.height); });
      const words = [...document.querySelectorAll('main svg text')].map((e) => parseFloat(getComputedStyle(e).fontSize) * e.ownerSVGElement.getScreenCTM().a);
      const tight = [...document.querySelectorAll('.isle, .bakla, .makam')].filter((g) => box(g.querySelector('text')).width > box(g.querySelector('.yuz')).width - 1).map((g) => g.textContent);
      return { wide: document.documentElement.scrollWidth, w, spill, tight, small: Math.min(...small), words: Math.min(...words) };
    });
    expect(m.wide).toBeLessThanOrEqual(m.w);
    expect(m.spill).toEqual([]);
    expect(m.tight, 'words wider than their box').toEqual([]);
    expect(m.small, 'smallest control in px').toBeGreaterThanOrEqual(36);
    expect(m.words, 'smallest word in a drawing, in px').toBeGreaterThanOrEqual(11.5);
    await context.close();
  });
}

for (const p of PAGES) {
  test(`${p}: the small state carries the three working rules, as the answers to its three questions`, async ({ page }) => {
    await page.goto(p);
    const son = page.locator('#state .son');
    await expect(son.locator('.uc')).toHaveText(tr(p) ? 'Her yapının bir mimarisi var. Benimki üç kurala dayanıyor.' : 'Every structure has an architecture. Mine rests on three rules.');
    await expect(son.locator('.kurallar li')).toHaveText(tr(p)
      ? ['Her işin tek sahibi var. Aynı işi iki kişi yapmaz, hiçbir iş ortada kalmaz.', 'Riskli iş kapıdan geçer. Geri dönüşü zor adım önce durur ve sorar.', 'Son söz insanda. Ajanlar hazırlar, kararı ben veririm.']
      : ['Every job has one owner. No two people do the same job, and no job is left lying around.', 'Risky work goes through a gate. A step that is hard to undo stops and asks first.', 'A person has the last word. Agents prepare, I decide.']);
    // Under the three questions, above the step-by-step reading, one rule per line, and nothing spills on a phone.
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      const g = await page.evaluate(() => { const b = (q) => document.querySelector(q).getBoundingClientRect(); const li = [...document.querySelectorAll('#state .kurallar li')].map((e) => e.getBoundingClientRect()); return { order: b('#state .bugun').bottom <= b('#state .uc').top && b('#state .kurallar').bottom <= b('#state .son details').top, stacked: li[1].top >= li[0].bottom && li[2].top >= li[1].bottom, extra: document.documentElement.scrollWidth - innerWidth }; });
      expect(g).toEqual({ order: true, stacked: true, extra: expect.any(Number) });
      expect(g.extra).toBeLessThanOrEqual(0);
    }
  });
}
