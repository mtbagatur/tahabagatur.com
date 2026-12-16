// @ts-check
// The W3 brand ("Buzul ve Kor · Ufuk") and logo A across the site.
const { test, expect } = require('@playwright/test');

// Solid colours of the W3 palette, as the browser reports them.
const COLOURS = {
  light: { zemin: 'rgb(237, 248, 251)', metin: 'rgb(6, 41, 62)', vurgu: 'rgb(170, 69, 17)', dugme: 'rgb(247, 253, 254)', suslu: 'rgb(54, 132, 164)', ana: 'rgb(2, 53, 96)' },
  dark: { zemin: 'rgb(4, 14, 42)', metin: 'rgb(232, 237, 243)', vurgu: 'rgb(239, 155, 80)', dugme: 'rgb(4, 14, 42)', suslu: 'rgb(115, 169, 225)', ana: 'rgb(232, 237, 243)' },
};

const STAMPED = [
  '/notes/audit-01-claude-code-vs-hermes', '/notes/audit-01-claude-code-vs-hermes/', '/notes/audit-01-claude-code-vs-hermes/matrix',
  '/notes/audit-01-claude-code-vs-hermes/method', '/notes/bekci-agent-security', '/notes/gpu-persistence-mode', '/notes/mlops-reference-setup',
  '/notes/parallel-ai-sessions', '/notes/red-team-my-own-rag-bot', '/tr/notes/audit-01-claude-code-vs-hermes', '/tr/notes/bekci-agent-security',
  '/tr/notes/gpu-persistence-mode', '/tr/notes/mlops-reference-setup', '/tr/notes/parallel-ai-sessions', '/tr/notes/red-team-my-own-rag-bot',
];

const pngSize = (buf) => [buf.readUInt32BE(16), buf.readUInt32BE(20)];

async function sitePages(request) {
  const xml = await (await request.get('/sitemap.xml')).text();
  const pages = [...xml.matchAll(/<loc>https:\/\/tahabagatur\.com([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
  return [...pages.filter((p) => !/^\/(kiris|film|tr\/film)\//.test(p)), '/404'];
}

test('every page carries the W3 browser-bar colours and icons', async ({ request }) => {
  const odd = [];
  const pages = await sitePages(request);
  expect(pages.length).toBeGreaterThan(20);
  for (const p of pages) {
    const html = await (await request.get(p)).text();
    const need = {
      'light theme-color': /<meta name="theme-color" content="#edf8fb" media="\(prefers-color-scheme: light\)">/,
      'dark theme-color': /<meta name="theme-color" content="#040e2a" media="\(prefers-color-scheme: dark\)">/,
      'svg icon': /<link rel="icon" href="\/favicon\.svg" type="image\/svg\+xml">/,
      '32px icon': /<link rel="icon" href="\/favicon-32\.png" sizes="32x32" type="image\/png">/,
      'touch icon': /<link rel="apple-touch-icon" href="\/apple-touch-icon\.png">/,
    };
    for (const [what, re] of Object.entries(need)) if (!re.test(html)) odd.push(`${p}: ${what}`);
    if (/<link rel="icon" href="data:/.test(html)) odd.push(`${p}: old inline icon`);
  }
  expect(odd).toEqual([]);
});

for (const home of ['/', '/tr/']) {
  test(`the old pixel seal stays in the footer of ${home}, next to the runes`, async ({ page }) => {
    await page.goto(home);
    await expect(page.locator('header svg.seal')).toHaveCount(0);
    const [seal, runes] = await Promise.all([page.locator('footer svg.seal').boundingBox(), page.locator('footer .runes').boundingBox()]);
    expect(seal && runes, 'seal and runes both shown').toBeTruthy();
    expect(Math.abs((seal.y + seal.height / 2) - (runes.y + runes.height / 2)), 'on one line').toBeLessThan(8);
    expect(Math.min(Math.abs(runes.x - (seal.x + seal.width)), Math.abs(seal.x - (runes.x + runes.width))), 'side by side').toBeLessThan(40);
  });
}

test('the icon files are the W3 set at the sizes their links promise', async ({ request }) => {
  const svg = await request.get('/favicon.svg');
  expect(svg.status()).toBe(200);
  expect(svg.headers()['content-type']).toContain('image/svg+xml');
  expect(pngSize(await (await request.get('/favicon-32.png')).body())).toEqual([32, 32]);
  expect(pngSize(await (await request.get('/apple-touch-icon.png')).body())).toEqual([180, 180]);
});

for (const home of ['/', '/tr/']) {
  test(`the share card on ${home} is the W3 card under a new version`, async ({ page, request }) => {
    await page.goto(home);
    for (const sel of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
      await expect(page.locator(sel)).toHaveAttribute('content', 'https://tahabagatur.com/og.png?v=5');
    }
    expect(pngSize(await (await request.get('/og.png')).body())).toEqual([1200, 630]);
  });
}

const SCHEMES = [
  ['light system', 'light', null, 'light'],
  ['dark system', 'dark', null, 'dark'],
  ['night chosen on a light system', 'light', 'dark', 'dark'],
  ['day chosen on a dark system', 'dark', 'light', 'light'],
];
for (const [name, system, stored, look] of SCHEMES) {
  test(`the home page wears the W3 colours: ${name}`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, colorScheme: /** @type {'light'|'dark'} */ (system) });
    if (stored) await context.addInitScript((v) => { try { localStorage.setItem('tb-tema', v); } catch (e) { /* private mode */ } }, stored);
    const page = await context.newPage();
    await page.goto('/');
    const got = await page.evaluate(() => {
      const cs = (sel, pseudo) => getComputedStyle(document.querySelector(sel), pseudo || null);
      return {
        zemin: cs('body').backgroundColor, metin: cs('body').color, vurgu: cs('#contact .big em').color,
        night: [cs('#breath .btn').backgroundColor, cs('#breath .btn').color, cs('#breath h2').color],
        mark: document.querySelector('header .brand svg.mark') ? [cs('header .brand svg.mark .m-ust').fill, cs('header .brand svg.mark .m-alt').fill] : null,
        stripe: cs('header', '::after').backgroundImage, stripeHeight: cs('header', '::after').height,
      };
    });
    const c = COLOURS[look];
    expect({ zemin: got.zemin, metin: got.metin, vurgu: got.vurgu }).toEqual({ zemin: c.zemin, metin: c.metin, vurgu: c.vurgu });
    // Breath is a night scene in both themes, so its button and words always wear the night colours.
    expect(got.night, 'breath: night colours in every theme').toEqual([COLOURS.dark.vurgu, COLOURS.dark.dugme, COLOURS.dark.metin]);
    expect(got.mark, 'mark: upper part, lower part').toEqual([c.ana, c.vurgu]);
    expect(got.stripeHeight).toBe('3px');
    expect(got.stripe).toContain('rgb(172, 67, 8)');
    expect(got.stripe).toContain('rgb(242, 176, 54)');
    // On light ground the warm stripe stops at gold; the pale sunrise stop would melt into the ground.
    if (look === 'dark') expect(got.stripe).toContain('rgb(250, 226, 176)');
    else expect(got.stripe).not.toContain('rgb(250, 226, 176)');
    await page.goto('/work/');
    const button = await page.evaluate(() => { const b = getComputedStyle(document.querySelector('.btn')); return [b.backgroundColor, b.color]; });
    expect(button, 'button: accent ground, its own text colour').toEqual([c.vurgu, c.dugme]);
    await context.close();
  });
}

for (const look of ['light', 'dark']) {
  test(`the ornament colour never colours text (${look})`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, colorScheme: /** @type {'light'|'dark'} */ (look) });
    const page = await context.newPage();
    const found = [];
    for (const p of ['/', '/tr/', '/notes/bekci-agent-security', '/work/slow-llm-prefill', '/404']) {
      await page.goto(p);
      found.push(...await page.evaluate((suslu) => {
        const out = [];
        for (const el of document.querySelectorAll('body *')) {
          const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (own && getComputedStyle(el).color === suslu) out.push(`${location.pathname} ${el.tagName.toLowerCase()}.${el.className}`);
          for (const pseudo of ['::before', '::after']) {
            const ps = getComputedStyle(el, pseudo);
            if (!['none', 'normal', '""'].includes(ps.content) && ps.color === suslu) out.push(`${location.pathname} ${el.tagName.toLowerCase()}${pseudo}`);
          }
        }
        return out;
      }, COLOURS[look].suslu));
    }
    expect(found).toEqual([]);
    await context.close();
  });
}

test('the B stamp sits in the note meta line, not at the note end', async ({ page }) => {
  const odd = [];
  for (const p of STAMPED) {
    await page.goto(p);
    if (await page.locator('.damga-son').count() !== 0) odd.push(`${p}: note-end stamp still there`);
    const stamp = page.locator('p.meta > svg.damga-meta');
    if (await stamp.count() !== 1) { odd.push(`${p}: no stamp in the meta line`); continue; }
    const box = await stamp.boundingBox();
    if (Math.round(box.width) !== 11 || Math.round(box.height) !== 11) odd.push(`${p}: ${box.width}x${box.height}`);
    if (await stamp.getAttribute('aria-hidden') !== 'true') odd.push(`${p}: not hidden from assistive technology`);
  }
  expect(odd).toEqual([]);
});

test('the 404 page carries the large B stamp', async ({ page }) => {
  await page.goto('/404');
  const stamp = page.locator('main.not-found > svg.damga-404');
  await expect(stamp).toHaveCount(1);
  const box = await stamp.boundingBox();
  expect(Math.round(box.width)).toBe(56);
  expect(await stamp.getAttribute('aria-hidden')).toBe('true');
});

test('the share cards of the inner pages are drawn on the W3 night ground', async ({ page, request }) => {
  const cards = new Set();
  for (const p of (await sitePages(request)).filter((x) => !['/', '/tr/', '/404'].includes(x))) {
    const m = (await (await request.get(p)).text()).match(/<meta property="og:image" content="https:\/\/tahabagatur\.com([^"?]+)/);
    if (m) cards.add(m[1]);
  }
  expect(cards.size).toBeGreaterThan(10);
  await page.goto('/404');
  // The most common colour of a corner patch is the card's ground; thin chart lines cannot outvote it.
  const odd = await page.evaluate(async (list) => {
    const out = [];
    for (const src of list) {
      const img = new Image(); img.src = src; await img.decode();
      const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
      const x = c.getContext('2d'); x.drawImage(img, 0, 0);
      const d = x.getImageData(0, c.height - 60, 60, 60).data; const seen = new Map();
      for (let i = 0; i < d.length; i += 4) { const k = `${d[i]},${d[i + 1]},${d[i + 2]}`; seen.set(k, (seen.get(k) || 0) + 1); }
      const [r, g, b] = [...seen].sort((a, z) => z[1] - a[1])[0][0].split(',').map(Number);
      if (Math.abs(r - 4) > 4 || Math.abs(g - 14) > 4 || Math.abs(b - 42) > 4) out.push(`${src}: rgb(${r}, ${g}, ${b})`);
    }
    return out;
  }, [...cards]);
  expect(odd).toEqual([]);
});
