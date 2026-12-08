// @ts-check
// Home signature: the day ruler in the hero and the Bekci figure in the proof ledger.
const { test, expect } = require('@playwright/test');

// Bursa is UTC+3 all year.
const bursa = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return new Date(Date.UTC(2026, 11, 7, h - 3, m));
};

const HOMES = [
  {
    path: '/', lang: 'en', start: '05:30 day starts',
    still: 'A ruler of the day in Bursa, 00 to 24. My day starts at 05:30.',
    live: (t) => `A ruler of the day in Bursa, 00 to 24. My day starts at 05:30. It is ${t} in Bursa now.`,
    figure: '7,565 / 123 / 6', words: /would have asked.*would have denied/,
  },
  {
    path: '/tr/', lang: 'tr', start: '05:30 gün başlar',
    still: "Bursa'da günün cetveli, 00'dan 24'e. Günüm 05:30'da başlar.",
    live: (t) => `Bursa'da günün cetveli, 00'dan 24'e. Günüm 05:30'da başlar. Şu an Bursa'da saat ${t}.`,
    figure: '7.565 / 123 / 6', words: /sorulurdu.*engellenirdi/,
  },
];

/** Opens a home page at a given Bursa time and waits until the now-mark has settled. */
async function openAt(page, path, hhmm) {
  await page.clock.setFixedTime(bursa(hhmm));
  await page.goto(path);
  const now = page.locator('.gun-mark.now');
  await expect(now).toHaveText(`Bursa ${hhmm}`);
  await now.evaluate((el) => Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished)));
}

/** Where a mark stands on the ruler, as a share of the ruler's width. */
const shareOfRuler = (page, mark) => page.evaluate((sel) => {
  const rule = document.querySelector('.home-hero .gun-rule').getBoundingClientRect();
  const m = document.querySelector(sel).getBoundingClientRect();
  return (m.left + m.width / 2 - rule.left) / rule.width;
}, mark);

for (const home of HOMES) {
  test.describe(`Home signature (${home.lang})`, () => {
    test('the day ruler marks 05:30 and the current time in Bursa', async ({ page }) => {
      await openAt(page, home.path, '13:00');
      await expect(page.locator('.home-hero .gun-rule')).toBeVisible();
      await expect(page.locator('.gun-hours .gun-start')).toHaveText(home.start);
      expect(await shareOfRuler(page, '.gun-mark.start')).toBeCloseTo(5.5 / 24, 2);
      expect(await shareOfRuler(page, '.gun-mark.now')).toBeCloseTo(13 / 24, 2);
      // The drawing is one image to assistive technology; its name says the same in words.
      await expect(page.getByRole('img', { name: home.live('13:00'), exact: true })).toBeVisible();
    });

    test('the now-mark follows the clock', async ({ page }) => {
      await page.clock.install({ time: bursa('13:00') });
      await page.goto(home.path);
      await expect(page.locator('.gun-mark.now')).toHaveText('Bursa 13:00');
      await page.clock.fastForward('02:30:00');
      await expect(page.locator('.gun-mark.now')).toHaveText('Bursa 15:30');
      expect(await shareOfRuler(page, '.gun-mark.now')).toBeCloseTo(15.5 / 24, 2);
      await expect(page.getByRole('img', { name: home.live('15:30'), exact: true })).toBeVisible();
    });

    test('the ruler is its own block between the call to action and the proof ledger', async ({ page }) => {
      await openAt(page, home.path, '13:00');
      const box = async (sel) => page.locator(sel).first().boundingBox();
      const cta = await box('.home-hero .cta');
      const ruler = await box('.home-hero .gun');
      const label = await box('.gun-mark.now i');
      const ledger = await box('.home-hero .ledger');
      expect(label.y, 'the time label clears the call to action').toBeGreaterThanOrEqual(cta.y + cta.height + 16);
      // Kept apart from the three-column ledger, so it cannot be read as a time axis for the figures.
      expect(ledger.y - (ruler.y + ruler.height)).toBeGreaterThanOrEqual(32);
      expect(Math.round(ruler.width)).toBe(Math.round(ledger.width));
    });

    for (const width of [375, 900, 1440]) {
      test(`the ruler leaves the compass rose where the live look has it at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await openAt(page, home.path, '13:00');
        const rose = () => page.evaluate(() => {
          const r = document.querySelector('.home-hero .rhumb .port').getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2, size: r.width };
        });
        const withRuler = await rose();
        // Without the ruler the hero is as tall as it is on the live site.
        await page.evaluate(() => document.querySelector('.home-hero .gun').remove());
        const live = await rose();
        expect(withRuler.x).toBeCloseTo(live.x, 0);
        expect(withRuler.y).toBeCloseTo(live.y, 0);
        expect(withRuler.size).toBeCloseTo(live.size, 1);
      });
    }

    for (const width of [320, 375, 561, 768, 1280]) {
      test(`every ruler label stays inside the page and clear of the others at ${width}px, all day`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        for (const hhmm of ['00:00', '05:30', '12:00', '23:59']) {
          await openAt(page, home.path, hhmm);
          const found = await page.evaluate(() => {
            const wrap = document.querySelector('.home-hero .wrap');
            const pad = parseFloat(getComputedStyle(wrap).paddingLeft);
            const edge = wrap.getBoundingClientRect();
            const box = (el) => { const r = el.getBoundingClientRect(); return { text: el.textContent, left: r.left, right: r.right, top: r.top, bottom: r.bottom }; };
            const shown = (el) => el.getClientRects().length > 0;
            const hours = [...document.querySelectorAll('.gun-hours > span')].filter(shown).map(box);
            const now = box(document.querySelector('.gun-mark.now i'));
            const startMark = box(document.querySelector('.gun-mark.start'));
            const outside = [...hours, now].filter((b) => b.left < edge.left + pad - 1 || b.right > edge.right - pad + 1).map((b) => b.text);
            const touching = hours.filter((b, i) => i > 0 && b.left < hours[i - 1].right + 6).map((b) => `${b.text} runs into the label before it`);
            if (now.bottom > startMark.top) touching.push('the time label sits on the 05:30 mark');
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
      await expect(page.getByRole('img', { name: home.still, exact: true })).toBeVisible();
      await context.close();
    });

    test('with reduced motion the now-mark does not animate', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.clock.setFixedTime(bursa('13:00'));
      await page.goto(home.path);
      await expect(page.locator('.gun-mark.now')).toHaveText('Bursa 13:00');
      expect(await page.locator('.gun-mark.now').evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
    });

    test('a printed page leaves the live ruler out', async ({ page }) => {
      await openAt(page, home.path, '13:00');
      await page.emulateMedia({ media: 'print' });
      await expect(page.locator('.home-hero .gun')).toBeHidden();
      await expect(page.locator('.home-hero .ledger')).toBeVisible();
    });

    test('the ruler script runs without console noise under the site security policy', async ({ page }) => {
      const noise = [];
      page.on('console', (m) => noise.push(`${m.type()}: ${m.text()}`));
      page.on('pageerror', (e) => noise.push(`pageerror: ${e.message}`));
      const response = await page.goto(home.path);
      expect(response.headers()['content-security-policy']).toContain("script-src 'self'");
      await expect(page.locator('.gun-mark.now')).toHaveText(/^Bursa \d\d:\d\d$/);
      // No inline style attributes in the markup: the ruler works under a stricter style policy too.
      await expect(page.locator('.home-hero .gun [style]:not(.gun-mark.now)')).toHaveCount(0);
      expect(noise).toEqual([]);
    });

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

test('the ruler script is first-party and loads only on the two home pages', async ({ page }) => {
  for (const [path, expected] of [['/', 1], ['/tr/', 1], ['/notes/', 0], ['/work/slow-llm-prefill', 0], ['/logs/canary/', 0]]) {
    await page.goto(path);
    await expect(page.locator('script[src^="/assets/vakit.js"]'), path).toHaveCount(expected);
  }
});
