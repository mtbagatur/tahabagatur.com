// @ts-check
// Reading measure on a desktop screen: running text averages no more than 75 characters a line
// (the comfortable 45-75 range) and 95% of full lines hold 80 or fewer (WCAG 1.4.8).
const { test, expect } = require('@playwright/test');

const PAGES = ['/', '/tr/', '/curiosity/', '/tr/curiosity/', '/notes/', '/tr/notes/',
  '/notes/bekci-agent-security', '/notes/gpu-persistence-mode', '/notes/mlops-reference-setup', '/notes/parallel-ai-sessions',
  '/notes/red-team-my-own-rag-bot', '/work/slow-llm-prefill', '/work/gpu-node-nvme-hang', '/work/agentless-monitoring-bridge',
  '/work/dns-migration-decision', '/tr/notes/bekci-agent-security', '/tr/work/slow-llm-prefill', '/tr/notes/parallel-ai-sessions'];

// Characters on every full line of running text (the last line of a block is short by nature, so it is left out).
// Only innermost text blocks count: a list item that holds paragraphs, like a talk row with its date column, is read through them.
function fullLines() {
  const out = [];
  for (const el of document.querySelectorAll('main p, main li, main dd')) {
    if (el.closest('nav, header, footer, .crumbs, figure, pre, table') || el.querySelector('p, li, dd')) continue;
    const words = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const re = /\S+/g; let m;
      while ((m = re.exec(n.textContent))) {
        const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
        const rect = r.getClientRects()[0];
        if (rect) words.push([Math.round(rect.top), m[0].length]);
      }
    }
    const lines = new Map();
    for (const [top, len] of words) {
      const k = [...lines.keys()].find((t) => Math.abs(t - top) < 6) ?? top;
      const v = lines.get(k) || [0, 0]; lines.set(k, [v[0] + len, v[1] + 1]);
    }
    const where = el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).trim().split(/\s+/).join('.') : '');
    out.push(...[...lines.values()].map(([chars, n]) => [chars + n - 1, `${location.pathname} ${where}`]).slice(0, -1));
  }
  return out;
}

test('running text keeps a readable measure at 1280 px', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const all = [];
  for (const p of PAGES) {
    await page.goto(p);
    await page.evaluate(() => document.fonts.ready);
    all.push(...await page.evaluate(fullLines));
  }
  all.sort((a, b) => a[0] - b[0]);
  const longest = all.slice(-3).reverse().map(([n, w]) => `${n} (${w})`).join(', ');
  const counts = all.map(([n]) => n);
  const avg = counts.reduce((a, b) => a + b, 0) / counts.length;
  const p95 = counts[Math.floor(0.95 * (counts.length - 1))];
  const note = `${counts.length} full lines, average ${avg.toFixed(1)}, 95th percentile ${p95}, longest ${longest}`;
  test.info().annotations.push({ type: 'measure', description: note });
  expect(counts.length, note).toBeGreaterThan(150);
  expect(avg, note).toBeLessThanOrEqual(75);
  expect(p95, note).toBeLessThanOrEqual(80);
});

// The narrower measure wraps the closing box of a note; a link label like "All notes" must move as a whole.
test('links inside a box never break across two lines', async ({ page }) => {
  const broken = [];
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 800 });
    for (const p of PAGES.filter((u) => /\/(notes|work)\//.test(u))) {
      await page.goto(p);
      await page.evaluate(() => document.fonts.ready);
      broken.push(...await page.evaluate((w) => [...document.querySelectorAll('main .box a')]
        .filter((a) => new Set([...a.getClientRects()].map((r) => Math.round(r.top))).size > 1)
        .map((a) => `${w}px ${location.pathname}: "${a.textContent.trim()}"`), width));
    }
  }
  expect(broken).toEqual([]);
});
