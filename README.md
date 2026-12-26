# tahabagatur.com

Source of [tahabagatur.com](https://tahabagatur.com), the personal site of Taha Bagatur (DevOps & MLOps engineer).

Plain static HTML and CSS with no build step and no cookies. Eight small first-party scripts ship: `assets/tema.js` (the day/night toggle; it keeps the choice in `localStorage`), `assets/vakit.js` (the time now, UTC+3, on the home pages' day ruler), `assets/merak.js` (the things to try on the curiosity page), `assets/duzen.js` (the same for its second walk), `assets/kopru.js` and `assets/ana.js` (the stones on the home pages that become a bridge, and the dashed route from the compass rose; that the bridge stands is kept in `localStorage`), `assets/rol.js` (the role game) and `film/algorithm/film.js` (the short film). The only third-party script is Cloudflare Web Analytics' cookieless beacon, which Cloudflare adds when it serves the pages (see below). Every other page works with JavaScript turned off and then follows the system colour scheme. Default language is English (`/`), with a full Turkish mirror under `/tr/`. Served by Cloudflare Pages.

## Layout

- `index.html`, `tr/index.html`: home pages (EN / TR), about the person: the way into the curiosity page, the agents, the game, the letter, contact. No work content; only a small menu link to `/work/`. Text marked `data-placeholder` is not final
- `work/index.html`, `tr/work/index.html`: the work page (cases, notes, agents, tools, talks, questions, CV)
- `curiosity/index.html`, `tr/curiosity/index.html`: one walk in eight stops, each with one thing to try: matching stones and sheep, carrying, completing the square, the seven bridges, the four cards, an adder made of logic, tit for tat, and the sentence that cannot be proved. Drawings are inline SVG, styled by `assets/merak.css` and driven by `assets/merak.js`; without the script the stories and the worked answers are still there
- `curiosity/order/index.html`, `tr/curiosity/order/index.html`: the second walk, in seven stops: bread, groups of ten, three keys, the circle of justice, rooms and walls, a small state of agents, three generations (`assets/duzen.js`, `assets/duzen.css`)
- `assets/img/`: stills on the home pages, captured from the game itself
- `assets/ana.css`, `assets/kopru.js`, `assets/ana.js`: the home pages only. The day ruler is the ground the stones stand on; a tap, a drag or Enter on the orange stone builds the arch. Without JavaScript the ruler stays and one line says the stones need it. Under the roles stands the cast (`ul.kadro`, a credit roll of the five public agents); after the night band of Breath come two thin rows (Bekçi, Ulak) and the one line that leads to the work page. The photograph band (`figure.bant`) and the listening link are in the markup but hidden until a real photograph and a recording exist
- `curiosity/role/index.html`, `tr/curiosity/role/index.html`: the role game, three roles played with the same nine stones (`assets/rol.js`, `assets/rol.css`); kept out of search results (`_headers`, robots meta) and out of the sitemap
- `assets/vakit.js`: the time now (UTC+3) on the home pages' day ruler (first-party, no network, no storage); without it the ruler still shows the 05:30 mark
- `work/*.html`, `tr/work/*.html`: case studies (`/work/<slug>`)
- `notes/index.html`, `tr/notes/index.html`: notes index (`/notes/`)
- `notes/*.html`, `tr/notes/*.html`: write-ups from real work
- `feed.xml`, `tr/feed.xml`: Atom feeds (EN / TR)
- `sitemap.xml`, `robots.txt`, `_headers`, `_redirects`: SEO, headers and redirects
- `assets/site.css`: shared stylesheet (light & dark mode)
- `assets/tema.js`: day/night toggle, loaded by every page that has the toggle in its header
- `logs/`, `tr/logs/`: build logs and the prompt-injection canary page (the canary page loads no script at all)
- Kiriş, the small breathing game, lives at kiris.tahabagatur.com. Its source is not part of this repository, and `/kiris/` redirects there (`_redirects`).
- `film/algorithm/`, `tr/film/algorithm/`: a 78-second film drawn on a canvas in code; both languages share `film/algorithm/film.js` and its subset fonts. These files are generated from a source kept outside this repo, so they are not edited by hand
- `/live/` and `/tr/live/`: static public status pages generated from JSON; no live connection by default
- `scripts/kontrol.sh`: deterministic site check (status codes, broken links, meta/OG tags, sitemap, feeds)
- `scripts/serve.py`: local server matching Cloudflare Pages clean URLs, headers and redirects
- `scripts/build-live.py`: renders the EN/TR static status pages from `live/data.json` (the public data export contract for open-ops-lab). Start with `python3 scripts/build-live.py && node scripts/og.mjs`; see the live-data section below.
- `scripts/og.mjs`: one social preview card per page (`og/…png`), rendered from the page's own og:title/description; re-renders only what changed. `--check` fails on stale cards (also run by the test suite). Pre-commit hook (`scripts/hooks`, enable once with `git config core.hooksPath scripts/hooks`) runs it automatically. Home pages keep the hand-made `/og.png`.
- `tests/site.spec.js`: Playwright + axe-core end-to-end and WCAG AA accessibility suite
- `tests/kopru.spec.js`, `tests/rol.spec.js`: the bridge on the home pages (mouse, touch, keyboard, reduced motion, no JavaScript, print) and the role game

## Check & Test

```sh
scripts/kontrol.sh                    # live site
python3 scripts/serve.py 8787         # local preview
scripts/kontrol.sh http://127.0.0.1:8787
npx playwright test                   # Playwright + axe accessibility and responsive suite
```

Each `kontrol.sh` finding is one line: `SEVERITY | page | issue`.

## Live status data

`live/data.json` is a safe example export matching the fields planned for open-ops-lab: generation timestamp, optional uptime and SLO values, and a bounded list of public alarm summaries. `null` means the metric is not connected; the example contains no real measurements or incidents. `python3 scripts/build-live.py` validates this schema and writes the static pages at `/live/` and `/tr/live/`; they fetch no data in the browser.

The real connection is a separate step: open-ops-lab should export only explicitly public, aggregated fields to this JSON schema, with timestamps and alarm text reviewed for sensitive identifiers before publication. The generator must run after export and before deployment. No endpoint, credential, or live data connection is configured in this repository.

Cloudflare Web Analytics has a commented insertion marker in each public HTML page. Analytics is on at the edge instead: Cloudflare adds its cookieless beacon (`static.cloudflareinsights.com`) to the pages it serves, so the repository holds no snippet and no token. The marker stays for a manual setup. CSP allowances follow [Cloudflare’s Web Analytics instructions](https://developers.cloudflare.com/web-analytics/faq/).

Talks: the ICAIS'24 abstract-book publisher page is linked. A safe public ICOLES proceedings link has not been verified: `[TEYİT]` remains on those two cards, and the downloadable PDF was intentionally not linked because it contains third-party contact details.
