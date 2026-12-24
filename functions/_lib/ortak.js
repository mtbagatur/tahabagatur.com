// Shared code for the monthly letter list (Cloudflare Pages Functions). Files under _lib are not routes.
// Secrets (Cloudflare, never in this repo): HMAC_ANAHTARI; SMTP_SIFRE when Zoho SMTP is used.
// Bindings: DB (D1). Optional: EMAIL (Cloudflare Email Service send_email binding).

export const ONAY_SURESI = 48 * 3600;          // a confirmation link works for 48 hours
export const BEKLEME_SILME = 7 * 86400;        // unconfirmed sign-ups are deleted after 7 days
export const TEKRAR_ONAY = 24 * 3600;          // at most one confirmation e-mail per address per day
export const IP_SINIRI = [8, 3600];            // 8 sign-up attempts per IP hash per hour
export const GUNLUK_EPOSTA = 300;              // all confirmation e-mails per day, whatever the source

const enc = new TextEncoder();
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64uText = (s) => b64u(enc.encode(s));
const unb64uText = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));

async function hmacKey(env) {
  if (!env.HMAC_ANAHTARI || env.HMAC_ANAHTARI.length < 32) throw new Error('HMAC_ANAHTARI is missing or shorter than 32 characters');
  return crypto.subtle.importKey('raw', enc.encode(env.HMAC_ANAHTARI), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}
export async function hmac(env, text) { return b64u(await crypto.subtle.sign('HMAC', await hmacKey(env), enc.encode(text))); }
export async function sha256(text) { return b64u(await crypto.subtle.digest('SHA-256', enc.encode(text))); }

// Token: base64url(JSON payload) + "." + base64url(HMAC-SHA256(payload part)). scripts/mektup-gonder.py makes the same.
export async function jetonYap(env, veri) {
  const govde = b64uText(JSON.stringify(veri));
  return govde + '.' + await hmac(env, govde);
}
// Fields: t (kind), k (subscription id), d (language); onay also n (nonce) and x (expiry, unix seconds).
export async function jetonCoz(env, jeton, tur) {
  if (typeof jeton !== 'string' || jeton.length > 1024) return null;
  const [govde, imza, fazla] = jeton.split('.');
  if (!govde || !imza || fazla !== undefined) return null;
  const key = await hmacKey(env);
  let veri;
  try {
    const ok = await crypto.subtle.verify('HMAC', key, Uint8Array.from(atob(imza.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)), enc.encode(govde));
    if (!ok) return null;
    veri = JSON.parse(unb64uText(govde));
  } catch { return null; }
  if (!veri || veri.t !== tur || typeof veri.k !== 'string' || !veri.k) return null;
  if (tur === 'onay' && (typeof veri.n !== 'string' || typeof veri.x !== 'number' || veri.x < Date.now() / 1000)) return null;
  return veri;
}

const SEMA = [
  `CREATE TABLE IF NOT EXISTS abone (id INTEGER PRIMARY KEY, kimlik TEXT NOT NULL UNIQUE, email TEXT NOT NULL UNIQUE, ad TEXT, dil TEXT NOT NULL CHECK (dil IN ('en','tr')), durum TEXT NOT NULL CHECK (durum IN ('beklemede','onayli','cikti')), jeton_ozet TEXT, olusturma TEXT NOT NULL, onay_tarihi TEXT, son_onay_epostasi TEXT)`,
  `CREATE INDEX IF NOT EXISTS abone_durum ON abone (durum, olusturma)`,
  `CREATE TABLE IF NOT EXISTS sinir (anahtar TEXT PRIMARY KEY, sayac INTEGER NOT NULL, bitis INTEGER NOT NULL)`,
];
let semaHazir = false;
export async function hazirla(env) {
  if (!env.DB) throw new Error('D1 binding DB is missing');
  if (!semaHazir) { await env.DB.batch(SEMA.map((s) => env.DB.prepare(s))); semaHazir = true; }
  // Clean-up on use (Pages has no cron): unconfirmed sign-ups after 7 days, finished rate windows.
  const simdi = Math.floor(Date.now() / 1000);
  await env.DB.batch([
    env.DB.prepare(`DELETE FROM abone WHERE durum = 'beklemede' AND olusturma < ?`).bind(new Date((simdi - BEKLEME_SILME) * 1000).toISOString()),
    env.DB.prepare(`DELETE FROM sinir WHERE bitis < ?`).bind(simdi),
  ]);
}

// Counts one event under a key for a fixed window; returns false once the limit is passed.
export async function sinirda(env, tur, deger, [limit, pencere]) {
  const simdi = Math.floor(Date.now() / 1000);
  const bitis = (Math.floor(simdi / pencere) + 1) * pencere;
  const anahtar = await hmac(env, `${tur}|${deger}|${bitis}`);
  const r = await env.DB.prepare(`INSERT INTO sinir (anahtar, sayac, bitis) VALUES (?, 1, ?) ON CONFLICT(anahtar) DO UPDATE SET sayac = sayac + 1 RETURNING sayac`).bind(anahtar, bitis).first();
  return r.sayac <= limit;
}

// same-origin, not no-referrer: with no-referrer browsers send "Origin: null" with our own buttons and the
// origin check refuses them. The link's token still never leaves the site.
// _headers does not reach Functions responses, so they carry the site's rules themselves.
export const GUVENLIK = {
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'same-origin',
  'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex',
};
export const yonlendir = (url) => new Response(null, { status: 303, headers: { Location: url, ...GUVENLIK } });
export const dilSec = (d) => (d === 'tr' ? 'tr' : 'en');
export const temiz = (s, n) => String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, n);
export function gecerliEposta(e) {
  return e.length <= 254 && /^[^\s@<>()",;:\\[\]]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(e);
}
export const kacir = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const siteAdresi = (env, request) => (env.SITE_URL || new URL(request.url).origin).replace(/\/$/, '');

// A small page in the site's own look, for every answer the functions give in a browser.
export function sayfa(dil, baslik, govdeHtml, durum = 200) {
  const ev = dil === 'tr' ? '/tr/' : '/';
  const html = `<!doctype html>
<html lang="${dil}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="color-scheme" content="light dark">
<title>${kacir(baslik)} · Taha Bagatur</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/site.css?v=20261224f">
<script src="/assets/tema.js"></script>
</head>
<body>
<header><div class="wrap"><a class="brand" href="${ev}">Taha Bagatur</a></div></header>
<main id="main" class="mektup-cevap"><div class="wrap">
<h1>${kacir(baslik)}</h1>
${govdeHtml}
<p class="geri"><a href="${ev}">${dil === 'tr' ? 'Ana sayfaya dön' : 'Back to the home page'}</a></p>
</div></main>
</body>
</html>`;
  return new Response(html, { status: durum, headers: { 'Content-Type': 'text/html; charset=utf-8', ...GUVENLIK } });
}
