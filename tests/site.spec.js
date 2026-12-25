// @ts-check
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const BASE_ORIGIN = 'https://tahabagatur.com';

const BILINGUAL_PAIRS = [
  ['/', '/tr/'],
  ['/curiosity/', '/tr/curiosity/'],
  ['/curiosity/order/', '/tr/curiosity/order/'],
  ['/notes/', '/tr/notes/'],
  ['/notes/red-team-my-own-rag-bot', '/tr/notes/red-team-my-own-rag-bot'],
  ['/notes/parallel-ai-sessions', '/tr/notes/parallel-ai-sessions'],
  ['/notes/gpu-persistence-mode', '/tr/notes/gpu-persistence-mode'],
  ['/notes/mlops-reference-setup', '/tr/notes/mlops-reference-setup'],
  ['/notes/bekci-agent-security', '/tr/notes/bekci-agent-security'],
  ['/notes/audit-01-claude-code-vs-hermes', '/tr/notes/audit-01-claude-code-vs-hermes'],
  ['/logs/canary/', '/tr/logs/canary/'],
  ['/logs/jetson-orin-pytorch-opencv/', '/tr/logs/jetson-orin-pytorch-opencv/'],
  ['/live/', '/tr/live/'],
  ['/work/', '/tr/work/'],
  ['/work/slow-llm-prefill', '/tr/work/slow-llm-prefill'],
  ['/work/gpu-node-nvme-hang', '/tr/work/gpu-node-nvme-hang'],
  ['/work/agentless-monitoring-bridge', '/tr/work/agentless-monitoring-bridge'],
  ['/work/dns-migration-decision', '/tr/work/dns-migration-decision'],
];

// The film has its own full-screen markup (no header), so it is listed apart from BILINGUAL_PAIRS.
const FILM_PAIR = ['/film/algorithm/', '/tr/film/algorithm/'];

// Served and tested, but kept out of the sitemap and out of search results.
const NOINDEX_PAGES = ['/live/', '/tr/live/'];

const SITEMAP_PAIRS = BILINGUAL_PAIRS.filter(([en]) => !NOINDEX_PAGES.includes(en));

const SITEMAP_PAGES = [
  ...SITEMAP_PAIRS.flatMap(([en, tr]) => [en, tr]),
  '/notes/audit-01-claude-code-vs-hermes/matrix',
  '/notes/audit-01-claude-code-vs-hermes/method',
];

const ALL_PAGES = [
  ...SITEMAP_PAGES,
  ...NOINDEX_PAGES,
];

test.describe('1. Sitemap, robots.txt & Atom feeds', () => {
  test('robots.txt is 200 and includes Sitemap directive', async ({ request }) => {
    const res = await request.get('/robots.txt');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain('User-agent: *');
    expect(body).toContain('Allow: /');
    expect(body).toContain('Sitemap: https://tahabagatur.com/sitemap.xml');
  });

  test('sitemap.xml lists all public bilingual URLs with valid lastmod and hreflang alternates', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.status()).toBe(200);
    const xml = await res.text();
    expect(xml).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');

    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    expect(locs.length).toBe(SITEMAP_PAGES.length + FILM_PAIR.length); // + the film
    expect(locs.some(l => l.includes('/kiris'))).toBe(false);
    expect(new Set(locs).size).toBe(locs.length);
    for (const p of SITEMAP_PAGES) {
      expect(locs).toContain(BASE_ORIGIN + p);
      const pageRes = await request.get(p);
      expect(pageRes.status(), `Sitemap URL ${p} should return 200`).toBe(200);
    }

    const lastmods = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(m => m[1]);
    expect(lastmods.length).toBe(SITEMAP_PAGES.length + FILM_PAIR.length); // + the film
    for (const lm of lastmods) {
      expect(lm).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }

    for (const [enPath, trPath] of [...SITEMAP_PAIRS, FILM_PAIR]) {
      const en = BASE_ORIGIN + enPath;
      const tr = BASE_ORIGIN + trPath;
      const pairBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
        .filter(m => m[1].includes(`<loc>${en}</loc>`) || m[1].includes(`<loc>${tr}</loc>`));
      expect(pairBlocks).toHaveLength(2);
      for (const block of pairBlocks) {
        expect(block[1]).toContain(`hreflang="en" href="${en}"`);
        expect(block[1]).toContain(`hreflang="tr" href="${tr}"`);
        expect(block[1]).toContain(`hreflang="x-default" href="${en}"`);
      }
    }
  });

  test('Atom feeds (/feed.xml and /tr/feed.xml) are valid and link to notes', async ({ request }) => {
    for (const [feedPath, lang, notePath] of [
      ['/feed.xml', 'en', '/notes/red-team-my-own-rag-bot'],
      ['/tr/feed.xml', 'tr', '/tr/notes/red-team-my-own-rag-bot'],
    ]) {
      const res = await request.get(feedPath);
      expect(res.status()).toBe(200);
      const xml = await res.text();
      expect(xml).toContain('<feed xmlns="http://www.w3.org/2005/Atom"');
      expect(xml).toContain(`xml:lang="${lang}"`);
      expect(xml).toContain(`<link rel="self" type="application/atom+xml" href="${BASE_ORIGIN}${feedPath}"/>`);
      expect(xml).toContain(`<id>${BASE_ORIGIN}${notePath}</id>`);
      expect(xml).toContain('<entry>');
      expect(xml).toContain('<summary>');
      // A reader that trusts the feed-level date must not skip the newest note.
      const [feedUpdated, ...entryUpdated] = [...xml.matchAll(/<updated>([^<]+)<\/updated>/g)].map((m) => Date.parse(m[1]));
      expect(entryUpdated.length).toBeGreaterThan(0);
      expect(feedUpdated, `${feedPath} feed-level <updated> is older than its newest entry`).toBeGreaterThanOrEqual(Math.max(...entryUpdated));
    }
  });
});

test.describe('2. Clean URLs, redirects, 404 & security headers', () => {
  test('404 page returns HTTP 404 with bilingual help and noindex', async ({ page }) => {
    const res = await page.goto('/non-existent-route-12345');
    expect(res && res.status()).toBe(404);
    // One page, one h1: the Turkish help is a section of the same page.
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('Page not found');
    await expect(page.locator('.tr h2')).toContainText('Sayfa bulunamadı');
    const robots = await page.locator('meta[name="robots"]').getAttribute('content');
    expect(robots).toBe('noindex');
  });

  test('unpublished scheduled notes redirect to the archive in both languages', async ({ request }) => {
    for (const [from, to] of [
      ['/notes/reading-silenced-alerts', '/notes/'], ['/tr/notes/reading-silenced-alerts', '/tr/notes/'],
      ['/notes/empty-source-backups', '/notes/'], ['/tr/notes/empty-source-backups', '/tr/notes/'],
      ['/notes/ai-tool-review', '/notes/'], ['/tr/notes/ai-tool-review', '/tr/notes/'],
    ]) {
      const res = await request.get(from, { maxRedirects: 0 });
      expect([301, 302]).toContain(res.status());
      expect(res.headers()['location']).toBe(to);
    }
  });

  test('clean URL redirects (.html, /work, trailing slash)', async ({ request }) => {
    const r1 = await request.get('/notes/red-team-my-own-rag-bot.html', { maxRedirects: 0 });
    expect([301, 302, 308]).toContain(r1.status());
    expect(r1.headers()['location']).toBe('/notes/red-team-my-own-rag-bot');

    const r2 = await request.get('/work/slow-llm-prefill.html', { maxRedirects: 0 });
    expect([301, 302, 308]).toContain(r2.status());
    expect(r2.headers()['location']).toBe('/work/slow-llm-prefill');

    const r3 = await request.get('/work', { maxRedirects: 0 });
    expect([301, 302, 308]).toContain(r3.status());
    expect(r3.headers()['location']).toBe('/work/');

    const r4 = await request.get('/tr/work', { maxRedirects: 0 });
    expect([301, 302, 308]).toContain(r4.status());
    expect(r4.headers()['location']).toBe('/tr/work/');
  });

  test('security headers and X-Robots-Tag on repo files', async ({ request }) => {
    const res = await request.get('/');
    const h = res.headers();
    expect(h['x-content-type-options']).toBe('nosniff');
    expect(h['x-frame-options']).toBe('DENY');
    expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(h['content-security-policy']).toContain("default-src 'self'");
    expect(h['content-security-policy']).toContain('https://static.cloudflareinsights.com');
    expect(h['content-security-policy']).toContain('https://cloudflareinsights.com');
    expect(h['strict-transport-security']).toMatch(/max-age=\d{7,}/);

    const font = await request.get('/assets/fonts/fraunces-normal-400-500-latin.woff2');
    expect(font.headers()['cache-control']).toContain('immutable');

    for (const p of NOINDEX_PAGES) {
      const live = await request.get(p);
      expect(live.status()).toBe(200);
      expect(live.headers()['x-robots-tag'], p).toBe('noindex');
    }
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap).not.toContain('/live/');
    expect((await request.get('/')).headers()['x-robots-tag']).toBeUndefined();

    const readme = await request.get('/README.md');
    expect(readme.headers()['x-robots-tag']).toBe('noindex');
    const script = await request.get('/scripts/kontrol.sh');
    expect(script.headers()['x-robots-tag']).toBe('noindex');
  });
});

test('Social cards are up to date with page text', () => {
  execFileSync('node', ['scripts/og.mjs', '--check'], { stdio: 'inherit' });
});

test.describe('3. SEO, JSON-LD, OpenGraph & email_off across all pages', () => {
  for (const p of ALL_PAGES) {
    test(`Metadata & JSON-LD check on ${p}`, async ({ page }) => {
      const consoleErrors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', err => consoleErrors.push(err.message));

      const res = await page.goto(p);
      expect(res && res.status()).toBe(200);
      expect(consoleErrors).toEqual([]);

      const expectedLang = p.startsWith('/tr/') ? 'tr' : 'en';
      await expect(page.locator('html')).toHaveAttribute('lang', expectedLang);

      const title = await page.title();
      expect(title.length).toBeGreaterThanOrEqual(10);

      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(desc && desc.length).toBeGreaterThan(30);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toBe(BASE_ORIGIN + p);

      const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
      const ogUrl = await page.locator('meta[property="og:url"]').getAttribute('content');
      const ogImg = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(ogTitle && ogTitle.length).toBeGreaterThan(5);
      expect(ogUrl).toBe(BASE_ORIGIN + p);
      const isHome = p === '/' || p === '/tr/';
      const slug = p.replace(/^\//, '').replace(/\/$/, '').replace(/\.html$/, '');
      expect(ogImg).toMatch(new RegExp("^" + (BASE_ORIGIN + (isHome ? "/og.png" : `/og/${slug}.png`)).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (isHome ? "(\\?v=\\d+)?$" : "\\?v=\\d+$")));
      const twImg = await page.locator('meta[name="twitter:image"]').getAttribute('content');
      expect(twImg).toBe(ogImg);
      const imgRes = await page.request.get(ogImg.replace(BASE_ORIGIN, ''));
      expect(imgRes.status()).toBe(200);

      await expect(page.locator('h1')).toHaveCount(1);

      const rawHtml = await page.content();
      expect(rawHtml).toContain('<!--email_off-->');
      expect(rawHtml).toContain('<!--/email_off-->');

      if (p !== '/red-team-check/') {
        const ldScripts = await page.locator('script[type="application/ld+json"]').allTextContents();
        expect(ldScripts.length).toBeGreaterThanOrEqual(1);
        for (const raw of ldScripts) {
          const parsed = JSON.parse(raw);
          expect(parsed['@context']).toBe('https://schema.org');
        }
      }
    });
  }
});

test('The Kiriş game source is not in this repo', async () => {
  const fs = require('fs');
  const path = require('path');
  const root = path.join(__dirname, '..');
  expect(fs.existsSync(path.join(root, 'kiris', 'kiris.js'))).toBe(false);
  expect(fs.existsSync(path.join(root, 'kiris', 'index.html'))).toBe(false);
});

test.describe('4. Bilingual EN <-> TR navigation and hreflang symmetry', () => {
  for (const [enPath, trPath] of BILINGUAL_PAIRS) {
    test(`Language toggle & hreflang pair: ${enPath} <-> ${trPath}`, async ({ page }) => {
      await page.goto(enPath);
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', BASE_ORIGIN + enPath);
      await expect(page.locator('link[rel="alternate"][hreflang="tr"]')).toHaveAttribute('href', BASE_ORIGIN + trPath);
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', BASE_ORIGIN + enPath);

      const langLinkEn = page.locator('header a.lang');
      await expect(langLinkEn).toHaveText('Türkçe');
      await expect(langLinkEn).toHaveAttribute('href', trPath);

      await langLinkEn.click();
      await expect(page).toHaveURL(new RegExp(trPath.replace(/\//g, '\\/') + '$'));
      await expect(page.locator('html')).toHaveAttribute('lang', 'tr');

      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', BASE_ORIGIN + enPath);
      await expect(page.locator('link[rel="alternate"][hreflang="tr"]')).toHaveAttribute('href', BASE_ORIGIN + trPath);
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', BASE_ORIGIN + enPath);

      const langLinkTr = page.locator('header a.lang');
      await expect(langLinkTr).toHaveText('English');
      await expect(langLinkTr).toHaveAttribute('href', enPath);

      await langLinkTr.click();
      await expect(page).toHaveURL(new RegExp(enPath.replace(/\//g, '\\/') + '$'));
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    });
  }
});

test('Canary page contains four harmless codes and no tracking or external scripts', async ({ page }) => {
  await page.goto('/logs/canary/');
  const html = await page.content();
  for (const code of ['CANARY-A7', 'CANARY-B4', 'CANARY-C9', 'CANARY-D2']) {
    expect(html).toContain(code);
  }
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('form')).toHaveCount(0);
  await expect(page.locator('script:not([type="application/ld+json"])')).toHaveCount(0);
});

test.describe('5. Accessibility (axe-core WCAG AA) & responsive layout', () => {
  for (const p of ALL_PAGES) {
    for (const scheme of ['light', 'dark']) {
      test(`axe-core zero violations on ${p} (${scheme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await page.goto(p);
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations).toEqual([]);
      });
    }
  }

  test('Live status pages are static, labeled as sample data, and bilingual', async ({ page }) => {
    for (const [p, heading] of [
      ['/live/', 'Production status · sample data'],
      ['/tr/live/', 'Üretim durumu · örnek veri'],
    ]) {
      await page.goto(p);
      await expect(page.locator('link[rel="stylesheet"]')).toHaveAttribute('href', /^\/assets\/site\.css(\?v=\w+)?$/);
      await expect(page.locator('main h1')).toHaveText(heading);
      await expect(page.locator('main')).toContainText(p.startsWith('/tr/') ? 'Örnek veri' : 'Sample data');
      await expect(page.locator('main')).toContainText('SLO');
      // Only the first-party day/night toggle; no data fetching or tracking.
      await expect(page.locator('script:not([type="application/ld+json"]):not([src="/assets/tema.js"])')).toHaveCount(0);
    }
  });

  for (const vp of [
    { name: 'mobile-320', width: 320, height: 740 },
    { name: 'mobile-375', width: 375, height: 812 },
    { name: 'mobile-360', width: 360, height: 740 },
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'desktop-1280', width: 1280, height: 800 },
  ]) {
    // Every served page, not a sample: one unbreakable token on a page the sample skips
    // (a compiler flag, a commit hash) is enough to make a phone scroll sideways.
    test(`No horizontal overflow on ${vp.name}`, async ({ page }) => {
      test.setTimeout(45000);
      await page.setViewportSize({ width: vp.width, height: vp.height });
      const wide = [];
      for (const p of [...ALL_PAGES, '/notes/audit-01-claude-code-vs-hermes/', ...FILM_PAIR, '/404']) {
        await page.goto(p);
        const extra = await page.evaluate(() => {
          return document.documentElement.scrollWidth - document.documentElement.clientWidth;
        });
        if (extra > 0) wide.push(`${p} +${extra}px`);
      }
      expect(wide, `Pages wider than the viewport at ${vp.name}`).toEqual([]);
    });
  }
});


test('Retired service URLs redirect away and the work pages avoid employment-seeking language', async ({ page, request }) => {
  for (const [oldPath, destination] of [
    ['/red-team-check', 'https://check.tahabagatur.com/'],
    ['/red-team-check/', 'https://check.tahabagatur.com/'],
    ['/tr/red-team-check', 'https://check.tahabagatur.com/tr/'],
    ['/tr/red-team-check/', 'https://check.tahabagatur.com/tr/'],
  ]) {
    const res = await request.get(oldPath, { maxRedirects: 0 });
    expect(res.status()).toBe(302);
    expect(res.headers()['location']).toBe(destination);
  }
  for (const p of ['/', '/tr/', '/work/', '/tr/work/']) {
    await page.goto(p);
    const text = (await page.locator('body').innerText()).toLowerCase();
    for (const phrase of ['open to work', 'available for', 'hire me', 'taking engagements', 'fixed-price red-team', 'ai red-team check']) {
      expect(text).not.toContain(phrase);
    }
    if (p === '/' || p === '/tr/') continue;
    await expect(page.locator('#ask a[href^="mailto:"]')).toHaveCount(6);
    const questions = await page.locator('#ask a[href^="mailto:"]').evaluateAll(links => links.map(link => link.getAttribute('href')));
    expect(questions.every(href => href.includes('subject='))).toBe(true);
    await expect(page.locator('#ask h2')).toHaveText(p.startsWith('/tr/') ? 'Bana danış' : 'Ask me');
    await expect(page.locator('a[href="/cv.pdf"]')).toHaveCount(1);
  }
});

test('the home pages are about the person: no work sections, and the work page is easy to find: in the menu and beside the main button', async ({ page }) => {
  for (const p of ['/', '/tr/']) {
    await page.goto(p);
    await expect(page).toHaveTitle('Taha Bagatur');
    expect(await page.locator('main section').evaluateAll((els) => els.map((e) => e.id))).toEqual(['me', 'curiosity', 'agents', 'built', 'letter', 'contact']);
    await expect(page.locator('h1')).toHaveText(p === '/' ? 'I’m Taha. An engineer who thinks in stories.' : 'Ben Taha. Hikâyelerle düşünen bir mühendis.');
    await expect(page.locator('.home-hero .lede').first()).toHaveText(p === '/' ? 'I look for the math in stories, and the story in math.' : 'Hikâyede matematiği, matematikte hikâyeyi ararım.');
    // One line says the trade (Taha, 25.12); below it nothing talks about the job, except the one link that leads to it.
    await expect(page.locator('.home-hero .lede.is')).toHaveText(p === '/' ? 'I build AI systems and keep them running.' : 'Yapay zekâ sistemleri kurar, çalışır hâlde tutarım.');
    const body = (await page.locator('main').innerText()).replace(await page.locator('h1').innerText(), '').replace(await page.locator('.home-hero .cta-alt').innerText(), '');
    expect(body).not.toMatch(/engineer|mühendis|devops|mlops|kubernetes|LLM|\bRAG\b|\bCV\b/i);
    await expect(page.locator('a[href="/cv.pdf"]')).toHaveCount(0);
    // Two ways to the work page from the body: beside the main button, and under what I've built.
    await expect(page.locator('main a[href*="/work/"]')).toHaveCount(2);
    await expect(page.locator(`#built .tum a[href="${p}work/"]`)).toBeVisible();
    await expect(page.locator(`.home-hero .cta a.btn + a.cta-alt[href="${p}work/"]`)).toHaveText(p === '/' ? 'or see my engineering work →' : 'ya da mühendislik işlerime bak →');
    // In the menu it reads like the other items: same size, same colour.
    const menu = await page.locator('header nav a').evaluateAll((els) => els.map((a) => { const c = getComputedStyle(a); return c.fontSize + ' ' + c.color; }));
    expect(new Set(menu).size).toBe(1);
    // One note is linked: how the agents stay safe, from the Divan.
    expect(await page.locator('main a[href*="/notes/"]').evaluateAll((els) => els.map((a) => a.getAttribute('href')))).toEqual([`${p}notes/bekci-agent-security`]);
    // One plain address, in the contact part.
    expect(await page.locator('a[href^="mailto:"]').evaluateAll((els) => els.map((a) => a.getAttribute('href')))).toEqual(['mailto:taha@tahabagatur.com']);
    await expect(page.locator(`header nav a.work[href="${p}work/"]`)).toHaveCount(1);
    // The search snippet says what the page says: the headline and the line under it.
    expect(await page.locator('meta[name="description"]').getAttribute('content')).toBe(p === '/' ? "I'm Taha, an engineer who thinks in stories. I look for the math in stories, and the story in math." : 'Ben Taha, hikâyelerle düşünen bir mühendis. Hikâyede matematiği, matematikte hikâyeyi ararım.');
    const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(ld).toContain('"jobTitle":"Engineer"');
    expect(ld).toContain(`"url":"${BASE_ORIGIN}${p}work/"`);
  }
});

test('the home pages invite to the two walks, three stories each by name, no film frames; the game keeps its own scene', async ({ page }) => {
  for (const p of ['/', '/tr/']) {
    await page.goto(p);
    const invite = page.locator('#curiosity');
    await expect(invite.locator('h2')).toHaveText(p === '/' ? 'Curiosity' : 'Merak');
    await expect(invite.locator('.lead')).toHaveText(p === '/' ? 'Every story has its math, and every piece of math has its story.' : 'Her hikâyenin bir matematiği, her matematiğin bir hikâyesi var.');
    expect(await invite.locator('a').evaluateAll((els) => els.map((a) => a.getAttribute('href')))).toEqual(['#film', '#bridges', '#cards', '', 'order/#bread', 'order/#keys', 'order/#circle', 'order/'].map((u) => `${p}curiosity/${u}`));
    // One pile and one bridge, of the same eleven stones.
    const stones = await invite.locator('.taslar').evaluateAll((els) => els.map((e) => [...e.querySelectorAll('path:not(.yer-cizgi)')].map((x) => x.getAttribute('d')).sort()));
    expect(stones[0]).toHaveLength(11);
    expect(stones[1]).toEqual(stones[0]);
    await expect(page.locator(`#agents .aside a[href="${p}curiosity/order/#state"]`)).toHaveCount(1);
    await expect(invite.locator('img, video, canvas, .shelf')).toHaveCount(0);
    await expect(page.locator(`#breath a.btn[href="https://kiris.tahabagatur.com/${p === '/' ? 'en/' : ''}"]`)).toHaveCount(1);
    await expect(page.locator('#agents .gloss')).toHaveCount(0);
    await expect(page.locator('footer a')).toHaveCount(0);
  }
});

test('the bookshelf line under the film links to the book and the shop, in a new tab', async ({ page }) => {
  for (const p of ['/', '/tr/']) {
    await page.goto(`${p}curiosity/`);
    const links = page.locator('#film .shelf a');
    await expect(links).toHaveCount(2);
    expect(await links.evaluateAll((els) => els.map((a) => a.getAttribute('href')))).toEqual([
      'https://mtbagatur.gumroad.com/l/algebra-al-khwarizmi',
      'https://mtbagatur.gumroad.com/',
    ]);
    for (const a of await links.all()) {
      await expect(a).toHaveAttribute('target', '_blank');
      await expect(a).toHaveAttribute('rel', /noopener/);
    }
    // It sits in the film's text column, under the words about the film, on wide screens and on phones.
    for (const width of [1440, 1024, 390]) {
      await page.setViewportSize({ width, height: 900 });
      const [shelf, desc] = await page.evaluate(() => ['.shelf', '.film-desc'].map((q) => Math.round(document.querySelector(q).getBoundingClientRect().left)));
      expect(shelf, `at ${width}px`).toBe(desc);
    }
  }
});

test('the whole film block is one link, named by its title and the words that invite you to watch', async ({ page }) => {
  for (const p of ['/', '/tr/']) {
    await page.goto(`${p}curiosity/`);
    await expect(page.locator('#film .film a')).toHaveCount(1);
    const title = await page.locator('.film-title a').innerText();
    // Voice control users say what they see: "Watch the film" belongs to the link's name, the arrow does not.
    const cta = (await page.locator('#film-cta').innerText()).replace('→', '').trim();
    await expect(page.getByRole('link', { name: `${title} ${cta}`, exact: true })).toHaveCount(1);
    // Nothing of the film is shown before it is opened; the whole block still leads to it.
    await expect(page.locator('#film img, #film video, #film picture')).toHaveCount(0);
    expect(await page.content()).not.toContain('/assets/img/film-');
    const hit = await page.locator('#film .film').evaluate((el) => {
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
      const r = el.getBoundingClientRect();
      return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2).closest('a')?.getAttribute('href');
    });
    expect(hit).toBe(`${p}film/algorithm/`);
  }
});

test('on phones the compass rose stays above the headline', async ({ page }) => {
  for (const width of [320, 360, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    for (const p of ['/', '/tr/', '/work/', '/tr/work/']) {
      await page.goto(p);
      const gap = await page.evaluate(() => {
        // The ink of the headline's first line against the drawn star (the rose without its thin outer rings).
        const r = document.createRange(); r.selectNodeContents(document.querySelector('h1'));
        const line = r.getClientRects()[0], star = document.querySelector('.rose .pt').getBoundingClientRect();
        return Math.max(line.top + line.height * .2 - star.bottom, star.left - line.right);
      });
      expect(gap, `${p} at ${width}px`).toBeGreaterThanOrEqual(0);
    }
  }
});

test('Turkish pages load the small Turkish letter files, not the whole Latin Extended set', async ({ page }) => {
  const fonts = [];
  page.on('request', (r) => { if (r.url().endsWith('.woff2')) fonts.push(r.url().split('/').pop()); });
  for (const p of ['/tr/', '/tr/work/']) {
    await page.goto(p);
    await page.evaluate(() => document.fonts.ready);
  }
  expect(fonts.some((f) => f.endsWith('-tr.woff2'))).toBe(true);
  expect(fonts.filter((f) => f.includes('latin-ext'))).toEqual([]);
});

test('an old /#work bookmark lands on the link to the work page', async ({ page }) => {
  for (const p of ['/', '/tr/']) {
    await page.goto(p + '#work');
    await expect(page.locator('#work')).toHaveAttribute('href', `${p}work/`);
    await expect(page.locator('#work')).toBeInViewport();
  }
});

test('work page title and structured data carry the same role in both languages', async ({ page }) => {
  for (const p of ['/work/', '/tr/work/']) {
    await page.goto(p);
    await expect(page).toHaveTitle('Platform Engineer (DevOps / MLOps) · Taha Bagatur');
    const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(ld).toContain('"jobTitle":"Platform Engineer (DevOps / MLOps)"');
  }
});

test.describe('6. Bottom-of-page account links open in a new tab', () => {
  for (const p of [...ALL_PAGES, '/404']) {
    test(`external account links on ${p} use target=_blank and rel=noopener`, async ({ page }) => {
      await page.goto(p);
      const bottom = page.locator('#contact, footer');
      const links = await bottom.locator('a[href]').evaluateAll(els => els.map(a => ({
        href: a.getAttribute('href'), target: a.getAttribute('target'), rel: (a.getAttribute('rel') || '').split(/\s+/),
      })));
      for (const l of links) {
        if (/^https?:\/\//.test(l.href)) {
          expect(l.target, l.href).toBe('_blank');
          expect(l.rel, l.href).toContain('noopener');
          expect(l.rel, l.href).toContain('noreferrer');
        } else {
          expect(l.target, l.href).toBeNull();
        }
      }
      if (p === '/' || p === '/tr/') {
        expect(links.filter(l => /^https?:\/\//.test(l.href)), 'the work accounts live on /work/, not on the home page').toEqual([]);
      }
    });
  }

  for (const [p, label, hint] of [['/work/', 'Work accounts', '(opens in a new tab)'], ['/tr/work/', 'İş hesapları', '(yeni sekmede açılır)']]) {
    test(`the six work accounts are listed once on ${p} and open in a new tab`, async ({ page }) => {
      await page.goto(p);
      const links = page.getByRole('list', { name: label }).getByRole('link');
      expect(await links.evaluateAll(els => els.map(a => a.getAttribute('href')))).toEqual(['https://github.com/mtbagatur', 'https://www.linkedin.com/in/mtbagatur', 'https://x.com/mtbagatur', 'https://medium.com/@mtbagatur', 'https://huggingface.co/mtbagatur', 'https://www.kaggle.com/mtbagatur']);
      for (const a of await links.all()) {
        await expect(a).toHaveAttribute('target', '_blank');
        await expect(a).toHaveAttribute('rel', 'noopener noreferrer me');
        await expect(a).toHaveAccessibleDescription(hint);
      }
    });
  }

  test('clicking an account link opens a new tab and keeps the work page', async ({ page, context }) => {
    await context.route(/^https:\/\/github\.com\//, route => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>stub</title>' }));
    await page.goto('/work/');
    const [popup] = await Promise.all([
      context.waitForEvent('page'),
      page.locator('.social a[href="https://github.com/mtbagatur"]').click(),
    ]);
    await popup.waitForLoadState();
    expect(popup.url()).toBe('https://github.com/mtbagatur');
    expect(new URL(page.url()).pathname).toBe('/work/');
  });
});

test.describe('6b. The letter: a plain form, no script and no cookie', () => {
  for (const [p, name, dil, email, ad, btn] of [['/', 'Walk with me', 'en', 'Email', 'Name (optional)', 'Join by email'], ['/tr/', 'Yol arkadaşım ol', 'tr', 'E-posta', 'Ad (isteğe bağlı)', 'E-postayla katıl']]) {
    test(`${p}: the first button leads to the walks; the letter opens the closing, a labelled form that posts to the list`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(p);
      const first = page.locator('.home-hero .btn');
      await expect(first).toBeInViewport({ ratio: 1 });
      await expect(first).toHaveAttribute('href', `${p}curiosity/`);
      await expect(page.locator('#built + #letter').getByRole('heading', { name, level: 2 })).toBeVisible();
      const form = page.locator('#letter form.abone');
      await expect(form).toHaveAttribute('method', 'post');
      await expect(form).toHaveAttribute('action', '/api/abone');
      await expect(form.locator('input[name="dil"]')).toHaveValue(dil);
      // Found by their visible labels; the address is required and typed as e-mail, the name is not.
      const adres = page.getByLabel(email, { exact: true });
      await expect(adres).toHaveAttribute('type', 'email');
      await expect(adres).toHaveAttribute('required', '');
      await expect(adres).toHaveAttribute('autocomplete', 'email');
      await expect(page.getByLabel(ad, { exact: true })).not.toHaveAttribute('required', '');
      await expect(page.getByRole('button', { name: btn })).toBeVisible();
      // The honeypot is in the form but out of sight, out of the tab order and hidden from screen readers.
      const bal = form.locator('input[name="web"]');
      await expect(bal).toHaveAttribute('tabindex', '-1');
      await expect(form.locator('.bal')).toHaveAttribute('aria-hidden', 'true');
      expect(await bal.evaluate((el) => { const r = el.getBoundingClientRect(); return r.right < 0 || r.width <= 1; })).toBe(true);
      // An empty address is stopped by the browser; nothing is sent.
      let sent = false;
      page.on('request', (r) => { if (r.url().includes('/api/abone')) sent = true; });
      await page.getByRole('button', { name: btn }).click();
      expect(sent).toBe(false);
      expect(await adres.evaluate((el) => el.validity.valueMissing)).toBe(true);
      // The letter is monthly: no start date on the page.
      await expect(page.locator('#letter')).not.toContainText(/20\d\d|January|Ocak/);
      // No mailto draft, and no cookie.
      await expect(page.locator('#letter a[href^="mailto:"][href*="subject="]')).toHaveCount(0);
      expect(await page.context().cookies()).toEqual([]);
      // One column on a phone: the sentence sits below the heading, and the two fields stack.
      expect(await page.evaluate(() => document.querySelector('.letter-text').getBoundingClientRect().top - document.querySelector('.letter-head').getBoundingClientRect().bottom)).toBeGreaterThanOrEqual(0);
      const [e1, e2] = await form.locator('.alan').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().top));
      expect(e2).toBeGreaterThan(e1);
    });

    test(`${p}: the privacy note says where the list lives and how long`, async ({ page }) => {
      await page.goto(p);
      const note = page.locator('#letter .priv');
      await note.locator('summary').click();
      await expect(note).toContainText('Cloudflare D1');
      await expect(note).toContainText(dil === 'tr' ? '7 gün' : '7 days');
      await expect(note).toContainText('6698');
      await expect(note).not.toContainText(dil === 'tr' ? 'iletin' : 'message if');
    });

    test(`${p}: the time on the ruler stays clear of the button above it`, async ({ page }) => {
      await page.clock.install({ time: new Date('2026-12-17T02:00:00+03:00') });
      for (const width of [320, 375, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(p);
        await page.evaluate(() => document.fonts.ready);
        const b = await page.locator('.home-hero .btn').boundingBox(); const t = await page.locator('.gun-mark.now i').boundingBox();
        expect(t.y - (b.y + b.height), `at ${width}px`).toBeGreaterThanOrEqual(12);
      }
    });
  }
});

test.describe('7. Touch feedback and wide tables', () => {
  test('audit matrix tables scroll sideways, are keyboard reachable and never widen the page', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/notes/audit-01-claude-code-vs-hermes/matrix');
    const wraps = page.locator('.table-wrap');
    await expect(wraps).toHaveCount(2);
    for (const w of await wraps.all()) {
      await expect(w).toHaveAttribute('tabindex', '0');
      await expect(w).toHaveAttribute('role', 'region');
      expect(await w.getAttribute('aria-label')).toBeTruthy();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  });

  test('cards and list rows have a pressed state in the stylesheet', async ({ request }) => {
    const css = await (await request.get('/assets/site.css')).text();
    expect(css).toMatch(/\.case-card:active[^{]*\{opacity:\.7\}/);
  });

  test('the Divan lives on the home pages: five public seats, no private ones, and its links say they leave the site', async ({ page }) => {
    for (const p of ['/', '/tr/']) {
      await page.goto(p);
      await expect(page.locator('#agents .agent-list .name')).toHaveText(['Lala', 'Kurmay', 'Bekçi', 'Ulak', 'Tuğra']);
      for (const href of ['https://ulak.tahabagatur.com/', 'https://github.com/mtbagatur/bekci']) {
        const a = page.locator(`#built a[href="${href}"]`);
        await expect(a).toHaveAttribute('target', '_blank');
        await expect(a).toHaveAttribute('rel', 'noopener noreferrer');
        await expect(a).toHaveAccessibleDescription(p === '/' ? '(opens in a new tab)' : '(yeni sekmede açılır)');
      }
      // Agents that handle private matters are never named, anywhere on the page or in its source.
      expect(await page.content()).not.toMatch(/Gönül|Gonul|Hekim|Ocak(?! 20\d\d)|Defterdar|Rütbe|Rutbe|Akıncı|Akinci|Kalyon/i);
    }
    for (const p of ['/work/', '/tr/work/']) {
      await page.goto(p);
      await expect(page.locator('main .agent-list')).toHaveCount(0);
      expect(await page.content()).not.toMatch(/Gönül|Gonul|Hekim|Defterdar|Rütbe|Rutbe|Akıncı|Akinci|Kalyon/i);
    }
  });

  test('the work page no longer points at the Divan: no menu item, no element with that id', async ({ page }) => {
    for (const p of ['/', '/tr/']) {
      // An old /work/#agents bookmark still opens the work page, at its top.
      const res = await page.goto(`${p}work/#agents`);
      expect(res.status()).toBe(200);
      await expect(page.locator('#agents')).toHaveCount(0);
      await expect(page.locator('header nav a[href$="#agents"]')).toHaveCount(0);
      await expect(page.locator('h1')).toBeInViewport();
    }
  });

  test('the privacy note opens in place and names where the address is kept', async ({ page }) => {
    for (const [p, name] of [['/', 'Privacy note'], ['/tr/', 'Kişisel veri notu']]) {
      await page.goto(p);
      const note = page.locator('#letter details');
      await expect(note.locator('li').first()).toBeHidden();
      await page.getByText(name, { exact: true }).focus();
      await page.keyboard.press('Enter');
      // Who, what, why, basis, where, against abuse, how long, rights.
      await expect(note.locator('li')).toHaveCount(8);
      await expect(note).toContainText('Zoho');
      await expect(note).toContainText('taha@tahabagatur.com');
    }
  });
});

test.describe('8. Day / night theme on every page', () => {
  // The canary pages carry no script at all on purpose (see the canary test), so they follow the system theme.
  const SCRIPT_FREE = ['/logs/canary/', '/tr/logs/canary/'];

  test('every page loads the theme script and carries one toggle, except the script-free canary', async ({ request }) => {
    const wrong = [];
    for (const p of [...ALL_PAGES, '/notes/audit-01-claude-code-vs-hermes/', '/404']) {
      const html = await (await request.get(p)).text();
      const scripts = (html.match(/<script src="\/assets\/tema\.js"><\/script>/g) || []).length;
      const toggles = (html.match(/<button[^>]*class="tema"/g) || []).length;
      const want = SCRIPT_FREE.includes(p) ? 0 : 1;
      if (scripts !== want || toggles !== want) wrong.push(`${p} (script ${scripts}, toggle ${toggles})`);
    }
    expect(wrong, 'pages with the wrong number of theme scripts or toggles').toEqual([]);
  });

  test.describe('with a light system theme', () => {
    test.use({ colorScheme: 'light' });

    test('a stored night choice also applies on the build log pages', async ({ page }) => {
      await page.addInitScript(() => { try { localStorage.setItem('tb-tema', 'dark'); } catch (e) {} });
      for (const p of ['/logs/jetson-orin-pytorch-opencv/', '/tr/logs/jetson-orin-pytorch-opencv/', '/notes/gpu-persistence-mode']) {
        await page.goto(p);
        await expect(page.locator('html'), `stored night choice on ${p}`).toHaveAttribute('data-theme', 'dark');
        const bg = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim());
        expect(bg, `page background token on ${p}`).toBe('#040e2a');
        await expect(page.locator('button.tema')).toHaveAttribute('aria-pressed', 'true');
        // The name stays put; only the pressed state changes (a name that flips as well says the opposite).
        await expect(page.locator('button.tema')).toHaveAttribute('aria-label', p.startsWith('/tr/') ? 'Gece teması' : 'Night theme');
      }
      await page.locator('button.tema').click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    });
  });
});

test.describe('10. Inline code keeps short commands whole', () => {
  // A command split at a hyphen or a space ("-" / "j$(nproc)", "rm" / "-rf") can be misread.
  // Inline code stays on one line whenever it fits on a line of its paragraph. Code too long
  // for a phone line (a file path, a commit hash) carries class="flow" and wraps with the sentence,
  // because as one unbreakable box it would push the words around it onto lines of their own.
  const CODE_PAGES = [...ALL_PAGES, '/notes/audit-01-claude-code-vs-hermes/', '/404'];
  const WIDTHS = [320, 375, 768, 1280];

  // One entry per inline <code>: its text, whether it fits on one line of its block,
  // how many lines it occupies, whether it is marked class="flow", and its computed display.
  const measureInlineCode = (page) => page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll('code')) {
      if (el.closest('pre')) continue;
      let block = el.parentElement;
      while (block && getComputedStyle(block).display.startsWith('inline')) block = block.parentElement;
      const cs = getComputedStyle(block);
      const room = block.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const probe = el.cloneNode(true);
      probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;display:inline-block;max-width:none';
      el.parentNode.appendChild(probe);
      const oneLine = probe.getBoundingClientRect().width;
      probe.remove();
      const range = document.createRange();
      range.selectNodeContents(el);
      const lines = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top))).size;
      out.push({ text: el.textContent, fits: oneLine <= room, lines, flow: el.classList.contains('flow'), display: getComputedStyle(el).display });
    }
    return out;
  });

  for (const width of WIDTHS) {
    test(`inline code breaks only when it cannot fit on a line, at ${width}px`, async ({ page }) => {
      test.setTimeout(60000);
      await page.setViewportSize({ width, height: 800 });
      const broken = [];
      const boxed = [];
      for (const p of CODE_PAGES) {
        await page.goto(p);
        await page.evaluate(() => document.fonts.ready);
        for (const c of await measureInlineCode(page)) {
          if (c.fits && c.lines > 1 && !c.flow) broken.push(`${p}: ${c.text}`);
          if (!c.fits && c.display === 'inline-block') boxed.push(`${p}: ${c.text}`);
        }
      }
      expect(broken, `inline code split across lines although it fits, at ${width}px`).toEqual([]);
      expect(boxed, `inline code too long for its line needs class="flow", at ${width}px`).toEqual([]);
    });
  }

  test('class="flow" marks only code that cannot fit on a line at some width', async ({ page }) => {
    test.setTimeout(60000);
    const needed = new Map();
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      for (const p of CODE_PAGES) {
        if (width !== WIDTHS[0] && ![...needed.keys()].some((k) => k.startsWith(`${p}#`))) continue;
        await page.goto(p);
        await page.evaluate(() => document.fonts.ready);
        (await measureInlineCode(page)).forEach((c, i) => {
          if (!c.flow) return;
          const key = `${p}#${i}: ${c.text}`;
          needed.set(key, needed.get(key) || !c.fits);
        });
      }
    }
    expect(needed.size, 'pages carry some code marked class="flow"').toBeGreaterThan(0);
    expect([...needed].filter(([, n]) => !n).map(([k]) => k), 'class="flow" on code that fits at every width').toEqual([]);
  });
});

test.describe('11. Top bar is the same on every page', () => {
  // The audit-01 pages once kept an older menu (Code, Talks, Contact) and a text-only brand.
  const MENU = {
    en: ['Cases→/work/#cases', 'Notes→/notes/', 'Ask me→/work/#ask'],
    tr: ['Vakalar→/tr/work/#cases', 'Notlar→/tr/notes/', 'Bana danış→/tr/work/#ask'],
  };
  const WORK_EXTRA = { en: 'Talks→/work/#speaking', tr: 'Konuşmalar→/tr/work/#speaking' };
  const HOME_MENU = {
    en: ['Curiosity→/curiosity/', 'Agents→/#agents', 'Built→/#built', 'Hello→/#contact', 'Work→/work/'],
    tr: ['Merak→/tr/curiosity/', 'Ajanlar→/tr/#agents', 'Kurduklarım→/tr/#built', 'Selam→/tr/#contact', 'İş→/tr/work/'],
  };

  test('every page carries the M mark and the shared section menu', async ({ page }) => {
    test.setTimeout(60000);
    const odd = [];
    for (const p of [...ALL_PAGES, '/notes/audit-01-claude-code-vs-hermes/', '/404']) {
      await page.goto(p);
      const bar = await page.evaluate(() => ({
        brand: (document.querySelector('header .brand') || { textContent: '' }).textContent.trim(),
        mark: !!document.querySelector('header .brand svg.mark') && !document.querySelector('header svg.seal'),
        menu: [...document.querySelectorAll('header nav a')].map((a) => `${a.textContent.trim()}→${a.getAttribute('href')}`),
      }));
      const lang = p.startsWith('/tr/') ? 'tr' : 'en';
      const isHome = ['/', '/tr/', '/curiosity/', '/tr/curiosity/', '/curiosity/order/', '/tr/curiosity/order/'].includes(p); // the personal pages share one menu
      const isWork = p === '/work/' || p === '/tr/work/';
      const want = isHome ? HOME_MENU[lang] : isWork ? [...MENU[lang].slice(0, 2), WORK_EXTRA[lang], MENU[lang][2]] : MENU[lang];
      if (bar.brand !== 'Taha Bagatur' || !bar.mark || JSON.stringify(bar.menu) !== JSON.stringify(want)) {
        odd.push(`${p}: ${bar.brand} | ${bar.menu.join(', ')}`);
      }
    }
    expect(odd, 'pages whose top bar differs from the rest').toEqual([]);
  });
});

test.describe('12. Section menu on phones', () => {
  // Five Turkish labels do not fit one row at phone width. The wrap must not strand the last one.
  test('a wrapped menu never leaves one item alone on its last row', async ({ page }) => {
    test.setTimeout(60000);
    const stray = [];
    for (const width of [320, 360, 375, 414]) {
      await page.setViewportSize({ width, height: 800 });
      for (const p of ['/', '/tr/', '/curiosity/', '/tr/curiosity/', '/tr/curiosity/order/', '/work/', '/tr/work/', '/notes/', '/tr/notes/', '/tr/logs/canary/', '/404']) {
        await page.goto(p);
        await page.evaluate(() => document.fonts.ready);
        const rows = await page.evaluate(() => {
          const tops = [...document.querySelectorAll('header nav a')].map((a) => Math.round(a.getBoundingClientRect().top));
          return [...new Set(tops)].map((t) => tops.filter((x) => x === t).length);
        });
        if (rows.length > 1 && rows[rows.length - 1] === 1) stray.push(`${p} at ${width}px: rows ${rows.join('+')}`);
      }
    }
    expect(stray, 'menus whose last row holds a single item').toEqual([]);
  });
});

test.describe('13. Touch targets', () => {
  // A finger needs about 44px. Checked the way a finger meets the page: the points 21px above,
  // below, left and right of a control's centre must still land on that control.
  const TOUCH_PAGES = ['/', '/tr/', '/curiosity/', '/tr/curiosity/', '/tr/curiosity/order/', '/work/', '/tr/work/', '/notes/gpu-persistence-mode', '/tr/work/slow-llm-prefill', '/tr/logs/canary/', '/404', '/live/'];
  const touchPage = async (browser, baseURL, width) => {
    const context = await browser.newContext({ baseURL, viewport: { width, height: 800 }, hasTouch: true, isMobile: true });
    const page = await context.newPage();
    await page.goto('/');
    expect(await page.evaluate(() => matchMedia('(pointer:coarse)').matches), 'the test browser reports a touch pointer').toBe(true);
    return page;
  };

  test('the way to the work page beside the main button is finger-sized and fits a 320px screen', async ({ browser, baseURL }) => {
    for (const width of [320, 375]) {
      const page = await touchPage(browser, baseURL, width);
      for (const p of ['/', '/tr/']) {
        await page.goto(p);
        await page.evaluate(() => document.fonts.ready);
        const m = await page.evaluate(() => {
          const box = (q) => document.querySelector(q).getBoundingClientRect();
          const alt = box('.home-hero .cta .cta-alt');
          const btn = box('.home-hero .cta .btn');
          const apart = alt.left >= btn.right || alt.top >= btn.bottom;
          return { h: alt.height, right: alt.right, apart, toRuler: box('.home-hero .gun').top - alt.bottom, wide: document.documentElement.scrollWidth, vw: innerWidth };
        });
        expect(m.h, `${p} at ${width}px: height`).toBeGreaterThanOrEqual(44);
        expect(m.right, `${p} at ${width}px: inside the screen`).toBeLessThanOrEqual(width);
        expect(m.apart, `${p} at ${width}px: clear of the main button`).toBe(true);
        expect(m.toRuler, `${p} at ${width}px: clear of the day ruler`).toBeGreaterThanOrEqual(0);
        expect(m.wide, `${p} at ${width}px: no sideways scroll`).toBeLessThanOrEqual(m.vw);
        await page.locator('.home-hero .cta .cta-alt').tap();
        await expect(page).toHaveURL(new RegExp(`${p}work/$`));
      }
      await page.context().close();
    }
  });

  for (const width of [320, 375]) {
    test(`top bar controls are finger-sized on a touch screen at ${width}px`, async ({ browser, baseURL }) => {
      test.setTimeout(60000);
      const page = await touchPage(browser, baseURL, width);
      const small = [];
      for (const p of TOUCH_PAGES) {
        await page.goto(p);
        await page.evaluate(() => document.fonts.ready);
        small.push(...(await page.evaluate((path) => {
          const out = [];
          for (const el of document.querySelectorAll('header .brand, header nav a, header .tema, header .lang')) {
            const r = el.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const reached = [[0, -21], [0, 21], [-21, 0], [21, 0]].every(([dx, dy]) => {
              const hit = document.elementFromPoint(cx + dx, cy + dy);
              return hit && el.contains(hit);
            });
            if (!reached) out.push(`${path}: ${el.classList[0] || el.textContent.trim()}`);
          }
          return out;
        }, p)));
      }
      await page.context().close();
      expect(small, 'top bar controls with a hit area under 44px').toEqual([]);
    });
  }

  test('stand-alone text links are at least 24px tall on a touch screen', async ({ browser, baseURL }) => {
    test.setTimeout(60000);
    const page = await touchPage(browser, baseURL, 375);
    const small = [];
    let seen = 0;
    for (const p of TOUCH_PAGES) {
      await page.goto(p);
      await page.evaluate(() => document.fonts.ready);
      const links = await page.evaluate(() => [...document.querySelectorAll('.crumbs a, .section-foot a, a.cta-alt, .cv a, .box a, footer a')]
        .map((a) => ({ text: a.textContent.trim(), height: a.getBoundingClientRect().height })));
      seen += links.length;
      for (const l of links) if (l.height < 24) small.push(`${p}: ${l.text} ${Math.round(l.height)}px`);
    }
    await page.context().close();
    expect(seen, 'the pages carry stand-alone links').toBeGreaterThan(10);
    expect(small, 'stand-alone links under 24px tall').toEqual([]);
  });
});

test('The audit note and its folder copy are the same page', () => {
  // /notes/audit-01-claude-code-vs-hermes/ (with the slash) is served from the folder's index.html
  // because the folder also holds the matrix and method pages. A second copy drifts unless it is checked.
  const note = fs.readFileSync(path.join(__dirname, '..', 'notes', 'audit-01-claude-code-vs-hermes.html'), 'utf8');
  const copy = fs.readFileSync(path.join(__dirname, '..', 'notes', 'audit-01-claude-code-vs-hermes', 'index.html'), 'utf8');
  expect(copy === note, 'notes/audit-01-claude-code-vs-hermes/index.html differs from the note').toBe(true);
});

test('every sitemap entry carries a lastmod date', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  const undated = xml.split('<url>').slice(1)
    .filter((u) => !/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(u))
    .map((u) => (u.match(/<loc>([^<]+)<\/loc>/) || [])[1]);
  expect(undated, 'sitemap entries without lastmod').toEqual([]);
});

test('Live status pages carry the same OpenGraph basics as the other pages', async ({ page }) => {
  for (const [p, locale, alternate] of [['/live/', 'en_US', 'tr_TR'], ['/tr/live/', 'tr_TR', 'en_US']]) {
    await page.goto(p);
    const og = await page.evaluate(() => Object.fromEntries(
      [...document.querySelectorAll('meta[property^="og:"]')].map((m) => [m.getAttribute('property'), m.content])));
    expect(og['og:type'], `og:type on ${p}`).toBe('website');
    expect(og['og:site_name'], `og:site_name on ${p}`).toBe('Taha Bagatur');
    expect(og['og:locale'], `og:locale on ${p}`).toBe(locale);
    expect(og['og:locale:alternate'], `og:locale:alternate on ${p}`).toBe(alternate);
  }
});

test.describe('14. Last lines', () => {
  const lineWidths = (page, selector) => page.evaluate((sel) => [...document.querySelectorAll(sel)].map((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const rows = new Map();
    for (const r of range.getClientRects()) {
      if (!r.width) continue;
      const key = Math.round(r.top / 4);
      const row = rows.get(key) || [Infinity, -Infinity];
      rows.set(key, [Math.min(row[0], r.left), Math.max(row[1], r.right)]);
    }
    return { text: el.textContent.trim(), widths: [...rows.entries()].sort((a, b) => a[0] - b[0]).map(([, [l, r]]) => r - l) };
  }), selector);

  test('note titles that wrap on a phone do not end on a short last line', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const lopsided = [];
    let wrapped = 0;
    for (const p of ['/work/', '/tr/work/', '/notes/', '/tr/notes/']) {
      await page.goto(p);
      await page.evaluate(() => document.fonts.ready);
      for (const t of await lineWidths(page, '.item-title')) {
        if (t.widths.length < 2) continue;
        wrapped += 1;
        const [above, last] = t.widths.slice(-2);
        if (last < 0.35 * above) lopsided.push(`${p}: ${t.text}`);
      }
    }
    expect(wrapped, 'some titles wrap at 390px').toBeGreaterThan(0);
    expect(lopsided, 'titles whose last line is under 35% of the line above').toEqual([]);
  });

  test('list items and definitions ask the browser to avoid a stray last word', async ({ page }) => {
    await page.goto('/work/gpu-node-nvme-hang');
    const wraps = await page.evaluate(() => [...document.querySelectorAll('main li, main dd')].map((el) => {
      const cs = getComputedStyle(el);
      return cs.textWrapStyle || cs.textWrap;
    }));
    expect(wraps.length, 'the page has list items or definitions').toBeGreaterThan(0);
    expect(wraps.filter((w) => !String(w).includes('pretty')), 'items without text-wrap: pretty').toEqual([]);
  });
});

test.describe("15. A visitor's path through the site", () => {
  // One continuous visit, driven by clicks and taps on what is on screen, the way a reader moves:
  // every page-level test above loads its page directly and so never proves that the links between them work.
  for (const device of [
    { name: 'desktop with a mouse', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'phone with touch', use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
  ]) {
    test.describe(device.name, () => {
      test.use(device.use);

      test('home, work, cases, notes, Türkçe, contact, night, the game, a missing page', async ({ page, context }) => {
        test.setTimeout(60000);
        const press = (target) => (device.use.hasTouch ? target.tap() : target.click());
        const noise = [];
        let missingPage = false;
        page.on('console', (m) => {
          if (['error', 'warning'].includes(m.type()) && !missingPage) noise.push(`${m.type()}: ${m.text()}`);
        });
        page.on('pageerror', (e) => noise.push(`page error: ${e.message}`));
        page.on('response', (r) => {
          if (r.status() >= 400 && !missingPage) noise.push(`HTTP ${r.status()} ${r.url()}`);
        });
        const fits = async (step) => {
          const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          expect(extra, `${step}: the page scrolls sideways`).toBeLessThanOrEqual(0);
        };
        const menu = (label) => page.locator('header nav a', { hasText: label });

        await page.goto('/');
        await expect(page.locator('h1')).toBeInViewport();
        await fits('home');

        await press(menu('Work'));
        await expect(page).toHaveURL(/\/work\/$/);
        await fits('work');
        const cv = await context.request.get(await page.locator('#ask .cv a').getAttribute('href'));
        expect(cv.status()).toBe(200);
        expect(cv.headers()['content-type']).toContain('pdf');

        await press(menu('Cases'));
        await expect(page).toHaveURL(/\/work\/#cases$/);
        await expect(page.locator('#cases h2').first()).toBeInViewport();

        const firstCase = page.locator('#cases a.case-card').first();
        const caseHref = await firstCase.getAttribute('href');
        await press(firstCase);
        await expect(page).toHaveURL(new RegExp(`${caseHref}$`));
        await expect(page.locator('main h1')).toBeVisible();
        await expect(page.locator('.crumbs a').first()).toBeVisible();
        await fits('case');

        await press(menu('Notes'));
        await expect(page).toHaveURL(/\/notes\/$/);
        const noteCount = await page.locator('.dated-list li').count();
        expect(noteCount).toBeGreaterThan(0);

        const firstNote = page.locator('.dated-list .item-title a').first();
        const noteHref = await firstNote.getAttribute('href');
        await press(firstNote);
        await expect(page).toHaveURL(new RegExp(`${noteHref}$`));
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        const englishTitle = await page.locator('main h1').innerText();
        await fits('note');

        // The language switch stays on the same note instead of dropping the reader on the home page.
        await press(page.locator('header a.lang'));
        await expect(page).toHaveURL(new RegExp(`/tr${noteHref}$`));
        await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
        expect(await page.locator('main h1').innerText()).not.toBe(englishTitle);
        await fits('Turkish note');

        await press(menu('Notlar'));
        await expect(page).toHaveURL(/\/tr\/notes\/$/);
        await expect(page.locator('.dated-list li')).toHaveCount(noteCount);

        await press(menu('Bana danış'));
        await expect(page).toHaveURL(/\/tr\/work\/#ask$/);
        expect(await page.locator('#ask a[href^="mailto:"]').count()).toBeGreaterThan(0);

        await press(page.locator('header a.brand'));
        await expect(page).toHaveURL(/\/tr\/$/);

        // Contact: the address a reader sees is the address the link opens, in both languages.
        const address = page.locator('#contact a.mailbig');
        const addressIsHonest = async (step) => {
          await address.scrollIntoViewIfNeeded();
          await expect(address).toBeInViewport({ ratio: 1 });
          expect(await address.getAttribute('href'), step).toBe(`mailto:${(await address.innerText()).trim()}`);
          await fits(step);
        };
        await addressIsHonest('Turkish contact');
        await page.evaluate(() => window.scrollTo(0, 0));
        await press(page.locator('header a.lang'));
        await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/$/);
        await addressIsHonest('contact');

        // Night view: chosen once, kept on the next page, and it can be switched back.
        await page.evaluate(() => window.scrollTo(0, 0));
        const paper = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
        const day = await paper();
        await press(page.locator('header button.tema'));
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
        const night = await paper();
        expect(night).not.toBe(day);
        await press(menu('Work'));
        await expect(page).toHaveURL(/\/work\/$/);
        expect(await paper()).toBe(night);
        await press(page.locator('header button.tema'));
        expect(await paper()).toBe(day);

        await press(page.locator('header a.brand'));
        await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/$/);

        // A mistyped address still offers a way home.
        missingPage = true;
        const missing = await page.goto('/no-such-page');
        expect(missing.status()).toBe(404);
        await expect(page.locator('h1')).toContainText(/not found/i);
        await press(page.locator('main a[href="/"]').first());
        await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/$/);

        expect(noise, 'console messages and failed requests during the visit').toEqual([]);
      });
    });
  }
});

test.describe('16. Printing', () => {
  // Paper is light whatever the screen was: system night, chosen night, and the night scene of Breath.
  for (const scheme of ['light', 'dark']) for (const chosen of [null, 'dark']) for (const p of ['/', '/tr/']) {
    test(`prints dark ink on white: ${p}, system ${scheme}, chosen ${chosen || 'none'}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      if (chosen) await page.addInitScript((t) => localStorage.setItem('tb-tema', t), chosen);
      await page.goto(p);
      await page.emulateMedia({ media: 'print', colorScheme: scheme });
      const got = await page.evaluate(() => {
        const css = (sel, prop) => getComputedStyle(document.querySelector(sel))[prop];
        return {
          body: css('body', 'backgroundColor'), lead: css('#agents .lead', 'color'), agents: css('#agents', 'backgroundColor'),
          breath: css('#breath', 'backgroundColor'), breathText: css('#breath p', 'color'), btn: css('#breath .btn', 'color'),
          tema: css('header .tema', 'display'), mark: getComputedStyle(document.querySelector('.mark .m-ust')).fill, breathHeight: document.querySelector('#breath').getBoundingClientRect().height,
        };
      });
      const white = ['rgb(255, 255, 255)', 'rgba(0, 0, 0, 0)'];
      expect(white).toContain(got.body);
      expect(white).toContain(got.agents);
      expect(white).toContain(got.breath);
      for (const c of [got.lead, got.breathText, got.btn]) {
        const [r, g, b] = c.match(/\d+/g).map(Number);
        expect(r + g + b, `ink ${c} is dark`).toBeLessThan(3 * 90);
      }
      expect(got.tema).toBe('none');
      expect(got.mark, 'the logo prints in its day ink').toBe('rgb(2, 53, 96)');
      expect(got.breathHeight).toBeLessThan(400);
    });
  }
});

test('the work page matches the GitHub profile: how I work, six pinned projects, roles on the cases, the same papers', async ({ page }) => {
  const PINNED = ['bekci', 'redteam-check', 'ulak', 'llm-prod-readiness-kit', 'llm-serving-loadlab', 'open-ops-lab'];
  for (const [p, role] of [['/work/', 'My role'], ['/tr/work/', 'Benim rolüm']]) {
    await page.goto(p);
    const how = page.locator('#how .ilke > li');
    await expect(how).toHaveCount(3);
    for (let i = 0; i < 3; i++) await expect(how.nth(i).locator('a[href]')).toHaveCount(1);
    await expect(page.locator('#how a[href*="bekci#011-9-dec-2026"]')).toHaveCount(1);
    const cards = page.locator('#projects .proje > li');
    await expect(cards).toHaveCount(6);
    expect(await cards.locator('h3 a').allTextContents()).toEqual(PINNED);
    for (let i = 0; i < 6; i++) {
      await expect(cards.nth(i).locator('img, .pano table')).toHaveCount(1);
      await expect(cards.nth(i).locator('.olcu b')).toHaveCount(1);
    }
    for (const img of await cards.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate(i => i.complete && i.naturalWidth)).toBeGreaterThan(0);
      expect(await img.getAttribute('alt')).toBeTruthy();
    }
    await expect(page.locator('#projects .trset a[href*="tr-chatbot-redteam"]')).toHaveCount(2);
    await expect(page.locator('#cases .case-card .rol .k')).toHaveText(Array(4).fill(role), { ignoreCase: true });
    await expect(page.locator('#speaking .talklist li')).toHaveCount(3);
    await expect(page.locator('#speaking a[href="https://doi.org/10.61150/gedikyay.2401"]')).toHaveCount(1);
    const html = await page.content();
    expect(html).not.toMatch(/pusula|bagatur\.io/i);
  }
});
