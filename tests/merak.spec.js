// @ts-check
// /curiosity/: the three things to try, by mouse, finger and keyboard, up to the end of each.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const PAGES = ['/curiosity/', '/tr/curiosity/'];
const tr = (p) => p.startsWith('/tr/');
const bridge = (page, uc, i = 0) => page.locator(`.kopru[data-uc="${uc}"]`).nth(i);
const land = (page, id) => page.locator(`.kara[data-yer="${id}"]`);
// SVG groups are pressed with a real click in the middle of what is drawn.
const press = async (loc) => { await loc.scrollIntoViewIfNeeded(); await loc.click(); };

test.beforeEach(async ({ page }) => {
  page.on('pageerror', (e) => { throw e; });
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

for (const p of PAGES) {
  test(`${p}: every story has its lesson, today, a worked answer and sources`, async ({ page }) => {
    await page.goto(p);
    await expect(page.locator('h1')).toHaveCount(1);
    // Eight stops, and one closing part about the walker.
    await expect(page.locator('main section > .wrap h2')).toHaveCount(9);
    await expect(page.locator('main section:not(#me) > .wrap h2')).toHaveCount(8);
    for (const id of ['stone', 'digits', 'square', 'bridges', 'cards', 'lamps', 'again', 'open']) {
      const s = page.locator(`#${id}`);
      await expect(s.locator('.ders')).toHaveCount(1);
      await expect(s.locator('.bugun')).toContainText(tr(p) ? 'Bugün:' : 'Today:');
      expect(await s.locator('.kaynak a[target="_blank"]').count()).toBeGreaterThan(0);
      await s.locator('summary').click();
      await expect(s.locator('details p').first()).toBeVisible();
    }
    for (const id of await page.locator('.yol a').evaluateAll((els) => els.map((a) => a.getAttribute('href')))) await expect(page.locator(id)).toHaveCount(1);
  });

  test(`${p}: the square is completed by tapping, and starts over`, async ({ page }) => {
    await page.goto(p);
    const svg = page.locator('.kare'), parts = page.locator('.kare .parca'), say = page.locator('#kare-durum');
    await expect(svg).toHaveAttribute('data-adim', '0');
    await expect(parts.nth(2)).toBeHidden();
    await press(parts.nth(0));
    await expect(svg).toHaveAttribute('data-adim', '1');
    await press(parts.nth(1));
    await expect(say).toContainText('25');
    await press(parts.nth(2));
    await expect(svg).toHaveAttribute('data-adim', '3');
    await expect(say).toContainText(/x\s=\s3/);
    // What is drawn is the sum: one square, 8 units of 36 on each side.
    const box = await svg.evaluate((s) => {
      const r = [...s.querySelectorAll('.yuz')].map((e) => e.getBoundingClientRect()), k = s.getBoundingClientRect().width / 516;
      return [Math.max(...r.map((b) => b.right)) - Math.min(...r.map((b) => b.left)), Math.max(...r.map((b) => b.bottom)) - Math.min(...r.map((b) => b.top))].map((v) => Math.round(v / k / 36));
    });
    expect(box).toEqual([8, 8]);
    await page.locator('#kare-bastan').click();
    await expect(svg).toHaveAttribute('data-adim', '0');
  });

  test(`${p}: the seven bridges end stuck, the numbers say why, the eighth bridge makes the walk`, async ({ page }) => {
    await page.goto(p);
    const say = page.locator('#kopru-durum'), why = page.locator('#kopru-neden');
    await press(bridge(page, 'k a'));
    await expect(say).toContainText(tr(p) ? 'Önce' : 'first');
    await press(land(page, 'k'));
    await press(bridge(page, 'd g'));
    await expect(say).toContainText(tr(p) ? 'bağlı değil' : 'does not touch');
    for (const b of [['k a', 0], ['k a', 1], ['k d', 0], ['a d', 0], ['a g', 0], ['a g', 1]]) await press(bridge(page, b[0], b[1]));
    await expect(say).toContainText(tr(p) ? '6 köprü geçtin, 1 köprü kaldı' : '6 bridges crossed, 1 left');
    await expect(page.locator('.kopru[aria-pressed="true"]')).toHaveCount(6);
    await why.click();
    await expect(page.locator('.derece')).toHaveText(['3', '5', '3', '3']);
    await expect(page.locator('.derece.tek')).toHaveCount(4);
    await why.click();
    await expect(page.locator('.derece')).toHaveText(['4', '5', '4', '3']);
    await expect(page.locator('.derece.tek')).toHaveText(['5', '3']);
    await press(land(page, 'a'));
    for (const b of [['k a', 0], ['k a', 1], ['a d', 0], ['k d', 0], ['k d', 1], ['d g', 0], ['a g', 0], ['a g', 1]]) await press(bridge(page, b[0], b[1]));
    await expect(say).toContainText(tr(p) ? 'Oldu' : 'Done');
    await expect(page.locator('.kopru[aria-pressed="true"]')).toHaveCount(8);
    await why.click();
    await expect(page.locator('.kopru:visible')).toHaveCount(7);
  });

  test(`${p}: ten rounds against tit for tat`, async ({ page }) => {
    await page.goto(p);
    const say = page.locator('#oyun-durum'), share = page.locator('#oyun-paylas'), keep = page.locator('#oyun-sakla'), again = page.locator('#oyun-bastan');
    const score = async () => [await page.locator('.toplam-ben').textContent(), await page.locator('.toplam-o').textContent()].map(Number);
    const play = async (moves) => { for (const m of moves) await (m === 's' ? share : keep).click(); };
    await play('ssssssssss');
    expect(await score()).toEqual([30, 30]);
    await expect(say).toContainText(tr(p) ? 'Kimse kimseyi yenmedi' : 'Nobody beat anybody');
    await expect(page.locator('.cubuk')).toHaveCount(20);
    await expect(share).toHaveAttribute('aria-disabled', 'true');
    await share.click({ force: true });
    await expect(page.locator('.cubuk')).toHaveCount(20);
    await again.click();
    await play('kkkkkkkkkk');
    expect(await score()).toEqual([14, 9]);
    await expect(say).toContainText('30–30');
    await again.click();
    // It answers a kept move once, then forgets.
    await play('sksss');
    expect(await score()).toEqual([3 + 5 + 0 + 3 + 3, 3 + 0 + 5 + 3 + 3]);
    await again.click();
    await play('sssssssssk');
    expect(await score()).toEqual([32, 27]);
    await expect(say).toContainText(tr(p) ? 'Son elde sakladın' : 'last round');
  });

  test(`${p}: without the script the stories, the finished square and the answers are there`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(p);
    await expect(page.locator('.kare .kose')).toBeVisible();
    await expect(page.locator('.derece')).toHaveCount(4);
    await expect(page.locator('main button:visible')).toHaveCount(0);
    await expect(page.locator('#again .hikaye')).toBeVisible();
    for (const s of await page.locator('.son summary').all()) await s.click();
    await expect(page.locator('.son details p:visible')).toHaveCount(35);
    await context.close();
  });

  for (const scheme of /** @type {const} */ (['light', 'dark'])) {
    test(`${p}: no accessibility findings once everything has been played (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      await page.goto(p);
      for (const i of [0, 1, 2]) await press(page.locator('.kare .parca').nth(i));
      await page.locator('#kopru-neden').click();
      await press(land(page, 'a'));
      await press(bridge(page, 'a d'));
      for (let i = 0; i < 7; i++) await press(page.locator('.koyun:not(.kayip)').nth(i));
      await press(page.locator('.sutun').nth(2));
      await page.locator('.kart').first().click();
      await page.locator('#kart-cevir').click();
      await press(page.locator('.anahtar').first());
      await page.locator('#sinir-hayir').click();
      for (let i = 0; i < 10; i++) await page.locator(i % 3 ? '#oyun-paylas' : '#oyun-sakla').click();
      for (const s of await page.locator('summary').all()) await s.click();
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });
  }

  test(`${p}: nothing spills over and the drawings stay finger-sized on a 320px touch screen`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width: 320, height: 700 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(p);
    await page.evaluate(() => document.fonts.ready);
    await page.locator('#kopru-neden').tap();
    await page.locator('#kopru-neden').tap();
    const m = await page.evaluate(() => {
      const w = innerWidth;
      const spill = [...document.querySelectorAll('main text, main p, main h1, main h2, main button, main a, main .kopru')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > w + 0.5 || r.left < -0.5); }).map((e) => e.textContent.trim().slice(0, 30));
      const small = [...document.querySelectorAll('main .kopru, main .parca, main .koyun:not(.kayip), main .sutun, main .anahtar, main .kart, main .dugmeler button:not([hidden])')].map((e) => { const r = e.getBoundingClientRect(); return Math.min(r.width, r.height); });
      const words = [...document.querySelectorAll('main svg text')].map((e) => parseFloat(getComputedStyle(e).fontSize) * e.ownerSVGElement.getScreenCTM().a);
      return { wide: document.documentElement.scrollWidth, w, spill, small: Math.min(...small), words: Math.min(...words) };
    });
    expect(m.wide).toBeLessThanOrEqual(m.w);
    expect(m.spill).toEqual([]);
    expect(m.small, 'smallest control in px').toBeGreaterThanOrEqual(36);
    expect(m.words, 'smallest word in a drawing, in px').toBeGreaterThanOrEqual(11.5);
    await context.close();
  });
}

test('the strips can be dragged: near its place a piece snaps in, elsewhere it goes back', async ({ page }) => {
  await page.goto('/curiosity/');
  const svg = page.locator('.kare'), strip = page.locator('.kare .parca').first();
  await svg.scrollIntoViewIfNeeded();
  const k = (await svg.boundingBox()).width / 516;
  const drag = async (dx, dy) => {
    const b = await strip.locator('.yuz').boundingBox();
    await page.mouse.move(b.x + 20, b.y + 20);
    await page.mouse.down();
    await page.mouse.move(b.x + 20 + dx * k, b.y + 20 + dy * k, { steps: 6 });
    await page.mouse.up();
  };
  const home = await strip.locator('.yuz').boundingBox();
  await drag(20, 190);
  await expect(svg).toHaveAttribute('data-adim', '0');
  expect((await strip.locator('.yuz').boundingBox()).x).toBeCloseTo(home.x, 0);
  await drag(-190, 25);
  await expect(svg).toHaveAttribute('data-adim', '1');
  expect((await strip.locator('.yuz').boundingBox()).x).toBeCloseTo(home.x - 222 * k, 0);
});

test('everything works from the keyboard, and says what it is', async ({ page }) => {
  await page.goto('/curiosity/');
  const parts = page.getByRole('button', { name: /strip|corner/ });
  for (const i of [0, 1, 2]) { await parts.nth(i).focus(); await page.keyboard.press(i % 2 ? 'Space' : 'Enter'); }
  await expect(page.locator('#kare-durum')).toContainText(/x\s=\s3/);
  await expect(parts.nth(2)).toHaveAccessibleName('25: corner, 5 by 5, in place');
  await page.getByRole('button', { name: 'North', exact: true }).focus();
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Bridge, north to east' }).focus();
  await page.keyboard.press('Space');
  await expect(page.locator('#kopru-durum')).toContainText('1 bridge crossed');
  await page.getByRole('button', { name: 'Share', exact: true }).focus();
  for (let i = 0; i < 10; i++) await page.keyboard.press('Enter');
  await expect(page.locator('#oyun-durum')).toContainText('30–30');
  await expect(page.locator('#oyun-paylas')).toBeFocused();
  await expect(page.locator('.oyun-cizim')).toHaveAccessibleName(/You 30, the other 30/);
});

test('the page sets no cookie, stores nothing and calls no one else', async ({ page, context }) => {
  const away = [];
  page.on('request', (r) => { if (!/^(data:|http:\/\/127\.0\.0\.1)/.test(r.url())) away.push(r.url()); });
  await page.goto('/curiosity/');
  await page.locator('#oyun-paylas').click();
  expect(away).toEqual([]);
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
});

for (const p of PAGES) {
  test(`${p}: one stone per sheep leaves one stone, and that stone brings the last sheep`, async ({ page }) => {
    await page.goto(p);
    const svg = page.locator('.suru'), sheep = page.locator('.koyun:not(.kayip)');
    for (let i = 0; i < 7; i++) { await press(sheep.nth(i)); await expect(svg).toHaveAttribute('data-adim', String(i + 1)); }
    await press(sheep.nth(0)); // a sheep takes one stone only
    await expect(svg).toHaveAttribute('data-adim', '7');
    await press(page.locator('.tas[role=button]'));
    await expect(svg).toHaveAttribute('data-adim', '8');
    await expect(page.locator('.kayip')).toHaveClass(/geldi/);
    await page.locator('#tas-bastan').click();
    await expect(svg).toHaveAttribute('data-adim', '0');
  });

  test(`${p}: 478 + 356 is 834 whichever column goes first`, async ({ page }) => {
    await page.goto(p);
    const cols = page.locator('.sutun'), digits = () => page.locator('.rakam').allTextContents();
    for (const order of [[2, 1], [1, 2]]) {
      await page.locator('#rakam-bastan').click();
      expect(await digits()).toEqual(['7', '12', '14']);
      for (const c of order) await press(cols.nth(c));
      expect(await digits()).toEqual(['8', '3', '4']);
      await expect(page.locator('.boncuk:not(.gitti)')).toHaveCount(15);
      await expect(page.locator('#rakam-durum')).toContainText('834');
    }
  });

  test(`${p}: the cards ask for E and 7, and for the same two in other clothes`, async ({ page }) => {
    await page.goto(p);
    const cards = page.locator('.kart'), say = page.locator('#kart-durum'), turn = page.locator('#kart-cevir');
    const right = tr(p) ? 'Doğru:' : 'Right:';
    await turn.click();
    await expect(page.locator('.kart.acik')).toHaveCount(0);
    for (const i of [0, 2]) await cards.nth(i).click();
    await turn.click();
    await expect(say).not.toContainText(right);
    await turn.click();
    for (const mode of [0, 1]) {
      if (mode) await page.locator('#kart-kilik').click();
      for (const i of [0, 3]) await cards.nth(i).click();
      await turn.click();
      await expect(say).toContainText(right);
      await expect(page.locator('.kart.gerek')).toHaveCount(2);
    }
  });

  test(`${p}: the lamps add the two switches, by keyboard too`, async ({ page }) => {
    await page.goto(p);
    const sw = page.locator('.anahtar');
    const sum = () => page.locator('.ampul').evaluateAll((els) => els.reduce((n, e, i) => n + (e.classList.contains('yanik') ? i + 1 : 0), 0));
    expect(await sum()).toBe(0);
    await press(sw.nth(0)); expect(await sum()).toBe(1);
    await sw.nth(1).focus(); await page.keyboard.press('Space'); expect(await sum()).toBe(2);
    await press(sw.nth(0)); expect(await sum()).toBe(1);
  });

  test(`${p}: the sentence ends outside the ring, and seven questions lead from stop to stop`, async ({ page }) => {
    await page.goto(p);
    await page.locator('#sinir-evet').click();
    await expect(page.locator('.sinir')).toHaveAttribute('data-hal', '1');
    await page.locator('#sinir-hayir').click();
    await expect(page.locator('.sinir')).toHaveAttribute('data-hal', '2');
    await page.locator('#sinir-ekle').click(); // the rule goes in, a new sentence is left outside
    await expect(page.locator('.sinir')).toHaveClass(/eklendi/);
    await expect(page.locator('.sinir')).toHaveAttribute('data-hal', '3');
    expect(await page.locator('.gecis p').evaluateAll((els) => els.every((e) => e.textContent.endsWith('?')))).toBe(true);
    await expect(page.locator('.gecis')).toHaveCount(7);
  });
}

test('the stone changes shape while the page scrolls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/tr/curiosity/');
  const shape = page.locator('.gecis path').first(), before = await shape.getAttribute('d');
  await page.locator('.gecis p').first().scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 500);
  await expect.poll(() => shape.getAttribute('d')).not.toBe(before);
});

for (const p of PAGES) {
  test(`${p}: the walk ends with where I lose track of time, after the last stop and before the letter line`, async ({ page }) => {
    await page.goto(p);
    const me = page.locator('#open + #me + .veda-bolum').locator('xpath=preceding-sibling::section[1]');
    await expect(me).toHaveAttribute('id', 'me');
    await expect(me.locator('h2')).toHaveText(tr(p) ? 'Zamanı unuttuğum yerler' : 'Where I lose track of time');
    await expect(me.locator('p')).toHaveText(tr(p)
      ? ['Çocukken bir kitabı açar, saatlerce kapatmazdım.', 'En çok tarih okurdum: insanı, devletleri, bir düzenin nasıl kurulup nasıl dağıldığını. Merakım hâlâ orada.', 'Bugün zamanı doğada, motosiklette, antrenmanda ve yeni bir şehrin sokaklarında da unutuyorum. Bir de bir şey kurup insanların önüne koyarken.']
      : ['As a child I would open a book and not put it down for hours.', 'Mostly history: people, states, how an order is built and how it falls apart. My curiosity still lives there.', 'These days I also lose track of time in nature, on a motorcycle, in training and in the streets of a new city. And when I build something and put it in front of people.']);
    // It does not run into the closing of the walk above it or the letter line below it.
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      const g = await page.evaluate(() => { const b = (q) => document.querySelector(q).getBoundingClientRect(); return [b('#me h2').top - b('#open .kapi-yol').bottom, b('.veda-bolum .veda').top - b('#me .ben-text').bottom, document.documentElement.scrollWidth - innerWidth]; });
      expect(g[0], `at ${width}px: room above`).toBeGreaterThanOrEqual(40);
      expect(g[1], `at ${width}px: room below`).toBeGreaterThanOrEqual(40);
      expect(g[2], `at ${width}px: sideways scroll`).toBeLessThanOrEqual(0);
    }
  });
}
