// @ts-check
// Home signature: the day ruler in the hero, which is also the ground the stones stand on.
// The mark on the line is .gun-mark.now; its label (.gun-simdi) sits under the line, clear of the stones.
// The Bekci figure stands in the proof ledger of the work page.
const { test, expect } = require('@playwright/test');

// Türkiye is UTC+3 all year.
const bursa = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return new Date(Date.UTC(2026, 11, 7, h - 3, m));
};

const HOMES = [
  {
    path: '/', lang: 'en', start: '05:30 my day starts',
    still: 'A ruler of my day, 00 to 24. My day starts at 05:30.',
    live: (t) => `A ruler of my day, 00 to 24. My day starts at 05:30. It is ${t} now (UTC+3).`, now: 'now',
    figure: '7,565 commands audited', words: /123 would have asked, 6 would have been denied/,
  },
  {
    path: '/tr/', lang: 'tr', start: '05:30 günüm başlar',
    still: "Günümün cetveli, 00'dan 24'e. Günüm 05:30'da başlar.",
    live: (t) => `Günümün cetveli, 00'dan 24'e. Günüm 05:30'da başlar. Şu an saat ${t} (UTC+3).`, now: 'şimdi',
    figure: '7.565 komut denetlendi', words: /123 komutta sorulurdu, 6 komut engellenirdi/,
  },
];

/** Opens a home page at a given time in Türkiye and waits until the now-mark has settled. */
async function openAt(page, path, hhmm) {
  await page.clock.setFixedTime(bursa(hhmm));
  await page.goto(path);
  const now = page.locator('.gun-simdi');
  await expect(now).toHaveText(new RegExp(`^(now|şimdi) ${hhmm}$`));
  await expect(page.locator('.gun-mark.now')).toBeVisible();
  await page.evaluate(() => Promise.all([...document.querySelectorAll('.gun-mark.now, .gun-simdi')].flatMap((el) => el.getAnimations({ subtree: true })).map((a) => a.finished)));
}

/** Where a mark stands on the ruler, as a share of the ruler's width. */
const shareOfRuler = (page, mark) => page.evaluate((sel) => {
  const rule = document.querySelector('.acilis .gun-rule').getBoundingClientRect();
  const m = document.querySelector(sel).getBoundingClientRect();
  return (m.left + m.width / 2 - rule.left) / rule.width;
}, mark);

for (const home of HOMES) {
  test.describe(`Home signature (${home.lang})`, () => {
    test('the day ruler marks 05:30 and the current time', async ({ page }) => {
      await openAt(page, home.path, '13:00');
      await expect(page.locator('.acilis .gun-rule')).toBeVisible();
      await expect(page.locator('.gun-hours .gun-start')).toHaveText(home.start);
      expect(await shareOfRuler(page, '.gun-mark.start')).toBeCloseTo(5.5 / 24, 2);
      expect(await shareOfRuler(page, '.gun-mark.now')).toBeCloseTo(13 / 24, 2);
      // The label stands under its own mark.
      expect(await page.evaluate(() => { const m = document.querySelector('.gun-mark.now').getBoundingClientRect(), l = document.querySelector('.gun-simdi i').getBoundingClientRect(); return m.left + m.width / 2 >= l.left - 1 && m.left + m.width / 2 <= l.right + 1 && l.top >= m.top; })).toBe(true);
      // The drawing is one image to assistive technology; its name says the same in words.
      await expect(page.getByRole('img', { name: home.live('13:00'), exact: true })).toBeVisible();
    });

    test('the now-mark follows the clock', async ({ page }) => {
      await page.clock.install({ time: bursa('13:00') });
      await page.goto(home.path);
      await expect(page.locator('.gun-simdi')).toHaveText(`${home.now} 13:00`);
      await page.clock.fastForward('02:30:00');
      await expect(page.locator('.gun-simdi')).toHaveText(`${home.now} 15:30`);
      expect(await shareOfRuler(page, '.gun-mark.now')).toBeCloseTo(15.5 / 24, 2);
      await expect(page.getByRole('img', { name: home.live('15:30'), exact: true })).toBeVisible();
    });

    test('the time label clears the introduction above it', async ({ page }) => {
      await openAt(page, home.path, '13:00');
      const lede = await page.locator('.acilis .lede').boundingBox();
      const label = await page.locator('.gun-simdi i').boundingBox();
      expect(label.y).toBeGreaterThanOrEqual(lede.y + lede.height + 16);
    });

    for (const width of [375, 900, 1440]) {
      test(`the ruler does not move the compass rose at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await openAt(page, home.path, '13:00');
        const rose = () => page.evaluate(() => {
          const r = document.querySelector('.acilis .harita .port').getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2, size: r.width };
        });
        const withRuler = await rose();
        // The rose hangs from the top of the page; taking the ruler and its labels out leaves it where it was.
        await page.evaluate(() => document.querySelectorAll('.acilis .gun, .acilis .gun-simdi, .acilis .gun-hours').forEach((el) => el.remove()));
        const live = await rose();
        expect(withRuler.x).toBeCloseTo(live.x, 0);
        expect(withRuler.y).toBeCloseTo(live.y, 0);
        expect(withRuler.size).toBeCloseTo(live.size, 1);
      });
    }

    for (const width of [320, 375, 641, 768, 1280]) {
      test(`every ruler label stays inside the page and clear of the others at ${width}px, all day`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        for (const hhmm of ['00:00', '05:30', '12:00', '23:59']) {
          await openAt(page, home.path, hhmm);
          const found = await page.evaluate(() => {
            const wrap = document.querySelector('.acilis .wrap');
            const pad = parseFloat(getComputedStyle(wrap).paddingLeft);
            const edge = wrap.getBoundingClientRect();
            const box = (el) => { const r = el.getBoundingClientRect(); return { text: el.textContent, left: r.left, right: r.right, top: r.top, bottom: r.bottom }; };
            const shown = (el) => el.getClientRects().length > 0;
            const hours = [...document.querySelectorAll('.gun-hours > span')].filter(shown).map(box);
            const now = box(document.querySelector('.gun-simdi i'));
            const startMark = box(document.querySelector('.gun-mark.start'));
            const outside = [...hours, now].filter((b) => b.left < edge.left + pad - 1 || b.right > edge.right - pad + 1).map((b) => b.text);
            const touching = hours.filter((b, i) => i > 0 && b.left < hours[i - 1].right + 6).map((b) => `${b.text} runs into the label before it`);
            // The time label has a row of its own: under the line and its marks, above the hours.
            const meets = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
            if (meets(now, startMark)) touching.push('the time label sits on the 05:30 mark');
            for (const h of hours) if (meets(now, h)) touching.push(`the time label sits on ${h.text}`);
            return { outside, touching, extra: document.documentElement.scrollWidth - document.documentElement.clientWidth };
          });
          expect(found.outside, `${hhmm}: labels outside the content column`).toEqual([]);
          expect(found.touching, `${hhmm}: labels touching`).toEqual([]);
          expect(found.extra, `${hhmm}: sideways scroll`).toBeLessThanOrEqual(0);
        }
      });
    }

    test('without JavaScript the ruler still shows 05:30 and no empty now-mark', async ({ browser, baseURL }) => {
      const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
      const page = await context.newPage();
      await page.goto(home.path);
      await expect(page.locator('.gun-hours .gun-start')).toHaveText(home.start);
      await expect(page.locator('.gun-mark.start')).toBeVisible();
      await expect(page.locator('.gun-mark.now')).toBeHidden();
      await expect(page.locator('.gun-simdi')).toBeHidden();
      await expect(page.getByRole('img', { name: home.still, exact: true })).toBeVisible();
      await context.close();
    });

    test('with reduced motion the now-mark does not animate', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.clock.setFixedTime(bursa('13:00'));
      await page.goto(home.path);
      await expect(page.locator('.gun-simdi')).toHaveText(`${home.now} 13:00`);
      expect(await page.evaluate(() => [...document.querySelectorAll('.gun-mark.now, .gun-simdi')].flatMap((el) => el.getAnimations({ subtree: true })).length)).toBe(0);
    });

    test('a printed page leaves the live ruler out', async ({ page }) => {
      await openAt(page, home.path, '13:00');
      await page.emulateMedia({ media: 'print' });
      await expect(page.locator('.acilis .gun')).toBeHidden();
      await expect(page.locator('.acilis .gun-simdi')).toBeHidden();
      await expect(page.locator('.acilis .gun-hours')).toBeHidden();
      await expect(page.locator('.acilis h1')).toBeVisible();
    });

    test('the ruler script runs without console noise under the site security policy', async ({ page }) => {
      const noise = [];
      page.on('console', (m) => noise.push(`${m.type()}: ${m.text()}`));
      page.on('pageerror', (e) => noise.push(`pageerror: ${e.message}`));
      const response = await page.goto(home.path);
      expect(response.headers()['content-security-policy']).toContain("script-src 'self'");
      await expect(page.locator('.gun-simdi')).toHaveText(new RegExp(`^${home.now} \\d\\d:\\d\\d$`));
      // No inline style attributes in the markup: the ruler works under a stricter style policy too.
      await expect(page.locator('.acilis .gun [style]:not(.gun-mark.now)')).toHaveCount(0);
      expect(noise).toEqual([]);
    });

    test('the proof ledger carries the Bekci figure and links to its source', async ({ page }) => {
      await page.goto(`${home.path}work/`);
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

test('the ruler script is first-party and loads only on the two home pages', async ({ page }) => {
  for (const [path, expected] of [['/', 1], ['/tr/', 1], ['/work/', 0], ['/notes/', 0], ['/work/slow-llm-prefill', 0], ['/logs/canary/', 0]]) {
    await page.goto(path);
    await expect(page.locator('script[src^="/assets/vakit.js"]'), path).toHaveCount(expected);
  }
});
