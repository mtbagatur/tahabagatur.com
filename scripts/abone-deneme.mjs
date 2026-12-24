#!/usr/bin/env node
// End-to-end test of the monthly letter list on a local Pages + D1 (nothing leaves the machine).
//   node scripts/abone-deneme.mjs [path/to/wrangler]
// Runs twice: e-mail written to the log (POSTA_SAHTE=1), then through a fake SMTP server on 127.0.0.1
// (exercises the Workers SMTP client). Also dry-runs scripts/mektup-gonder.py against the local database.
import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:net';
import { mkdtempSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { chromium } from '@playwright/test';

// A leave link as scripts/mektup-gonder.py makes it (same token format as functions/_lib/ortak.js).
const b64u = (b) => Buffer.from(b).toString('base64url');
const cikJetonu = (kimlik, dil) => { const g = b64u(JSON.stringify({ t: 'cik', k: kimlik, d: dil })); return g + '.' + createHmac('sha256', KEY_).update(g).digest('base64url'); };

// The local D1 file: the one SQLite file under the state folder that holds the abone table.
function d1Dosyasi(kok) {
  const tum = (d) => readdirSync(d).flatMap((n) => { const y = join(d, n); return statSync(y).isDirectory() ? tum(y) : y.endsWith('.sqlite') ? [y] : []; });
  return tum(kok).find((f) => { const d = new DatabaseSync(f, { readOnly: true }); try { return !!d.prepare("SELECT 1 FROM sqlite_master WHERE name='abone'").get(); } finally { d.close(); } });
}

const WRANGLER = process.argv[2] || 'npx';
const KEY = 'yerel-deneme-anahtari-en-az-otuz-iki-karakter';
var KEY_ = KEY;
let gecti = 0;
const bosPort = () => new Promise((r) => { const s = createServer().listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => r(port)); }); });

function smtpSahte() {
  const gelen = [];
  const srv = createServer((c) => {
    let tampon = '', veri = false, ileti = '', kimlik = 0; // auth state per connection
    c.write('220 sahte ESMTP\r\n');
    c.on('data', (d) => {
      tampon += d.toString();
      let i;
      while ((i = tampon.indexOf('\r\n')) !== -1) {
        const l = tampon.slice(0, i); tampon = tampon.slice(i + 2);
        if (veri) { if (l === '.') { veri = false; gelen.push(ileti); ileti = ''; c.write('250 tamam\r\n'); } else ileti += l + '\n'; continue; }
        if (/^EHLO/i.test(l)) c.write('250-sahte\r\n250 AUTH LOGIN\r\n');
        else if (/^AUTH LOGIN/i.test(l)) c.write('334 VXNlcm5hbWU6\r\n');
        else if (/^[A-Za-z0-9+/=]+$/.test(l) && kimlik === 0) { kimlik = 1; gelen.auth = l; c.write('334 UGFzc3dvcmQ6\r\n'); }
        else if (/^[A-Za-z0-9+/=]+$/.test(l) && kimlik === 1) { kimlik = 2; c.write('235 ok\r\n'); }
        else if (/^MAIL FROM/i.test(l) || /^RCPT TO/i.test(l)) c.write('250 ok\r\n');
        else if (/^DATA/i.test(l)) { veri = true; c.write('354 go\r\n'); }
        else if (/^QUIT/i.test(l)) { c.write('221 bye\r\n'); c.end(); }
        else c.write('500 ?\r\n');
      }
    });
  });
  return new Promise((r) => srv.listen(0, '127.0.0.1', () => r({ srv, port: srv.address().port, gelen })));
}

async function calistir(mod) {
  const ok = (ad) => { gecti++; console.log(`  ✓ [${mod}] ${ad}`); };
  const durum = mkdtempSync(join(tmpdir(), 'abone-'));
  const port = await bosPort();
  let smtp;
  const b = ['--binding', `HMAC_ANAHTARI=${KEY}`, '--binding', `SITE_URL=http://127.0.0.1:${port}`];
  // wrangler.toml names the real mail server; blank it here so nothing leaves the machine.
  if (mod === 'sahte') b.push('--binding', 'SMTP_HOST=', '--binding', 'POSTA_SAHTE=1');
  else { smtp = await smtpSahte(); b.push('--binding', 'SMTP_HOST=127.0.0.1', '--binding', `SMTP_PORT=${smtp.port}`, '--binding', 'SMTP_TLS=off', '--binding', 'SMTP_SIFRE=deneme'); }
  const args = [...(WRANGLER === 'npx' ? ['wrangler'] : []), 'pages', 'dev', '.', '--port', String(port), '--ip', '127.0.0.1', '--inspector-port', String(await bosPort()), '--d1', 'DB=abone', '--persist-to', durum, '--compatibility-date=2026-12-01', ...b];
  const p = spawn(WRANGLER, args, { stdio: ['ignore', 'pipe', 'pipe'], detached: true });
  let log = '';
  p.stdout.on('data', (d) => (log += d)); p.stderr.on('data', (d) => (log += d));
  const B = `http://127.0.0.1:${port}`;
  let acik = false;
  for (let i = 0; i < 120 && !acik && p.exitCode === null; i++) { try { await fetch(B + '/'); acik = true; } catch { await new Promise((r) => setTimeout(r, 250)); } }
  if (!acik) { try { process.kill(-p.pid, 'SIGTERM'); } catch {} throw new Error(`[${mod}] wrangler did not start:\n` + log.slice(-1500)); }
  const postaSayisi = () => (mod === 'sahte' ? (log.match(/POSTA_SAHTE /g) || []).length : smtp.gelen.length);
  // The confirmation e-mail leaves after the answer (waitUntil), so wait for a link not seen before.
  const gorulen = new Set();
  const sonLink = async () => {
    for (let i = 0; i < 20; i++) {
      const kaynak = mod === 'sahte' ? log : smtp.gelen.map((x) => Buffer.from(x.split('\n\n').slice(1).join('').replace(/\n/g, ''), 'base64').toString()).join('\n');
      const m = [...kaynak.matchAll(/\/api\/onay\?j=([A-Za-z0-9_\-.%]+)/g)].pop();
      if (m && !gorulen.has(m[1])) { gorulen.add(m[1]); return decodeURIComponent(m[1]); }
      await new Promise((r) => setTimeout(r, 250));
    }
    throw new Error('no confirmation link found');
  };
  const form = (o) => new URLSearchParams(o).toString();
  const post = (yol, govde, h = {}) => fetch(B + yol, { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Origin: B, ...h }, body: govde });
  try {
    let r = await post('/api/abone', form({ dil: 'tr', email: 'X@Ornek.com', ad: 'Ali', web: '' }));
    assert.equal(r.status, 303); assert.match(r.headers.get('location'), /\/api\/abone\?tamam=1&dil=tr$/);
    const link = await sonLink(); ok('kayıt 303 ile teşekkür sayfasına gider, onay e-postası çıkar');
    r = await fetch(B + '/api/abone?tamam=1&dil=tr'); assert.match(await r.text(), /Gelen kutuna bak/); ok('teşekkür sayfası Türkçe');

    const once = postaSayisi();
    r = await post('/api/abone', form({ dil: 'tr', email: 'x@ornek.com', web: '' })); assert.equal(r.status, 303);
    await new Promise((r) => setTimeout(r, 300)); assert.equal(postaSayisi(), once); ok('aynı adrese 24 saat içinde ikinci onay e-postası gitmez, cevap aynı');
    r = await post('/api/abone', form({ dil: 'en', email: 'bot@ornek.com', web: 'http://spam' })); assert.equal(r.status, 303);
    await new Promise((r) => setTimeout(r, 300)); assert.equal(postaSayisi(), once); ok('bal küpü dolu: e-posta yok, cevap aynı');
    r = await post('/api/abone', form({ dil: 'en', email: 'not-an-address', web: '' })); assert.equal(r.status, 400); ok('geçersiz adres 400');
    r = await post('/api/abone', form({ dil: 'en', email: 'y@ornek.com' }), { Origin: 'https://kotu.example' }); assert.equal(r.status, 403); ok('başka kökenden gelen form 403');

    r = await fetch(B + '/api/onay?j=' + encodeURIComponent(link)); let t = await r.text();
    assert.equal(r.status, 200); assert.match(t, /<form method="post" action="\/api\/onay">/);
    const db = () => new DatabaseSync(d1Dosyasi(durum), { readOnly: true });
    assert.equal(db().prepare("SELECT durum FROM abone WHERE email='x@ornek.com'").get().durum, 'beklemede'); ok('onay bağlantısını açmak tek başına onaylamaz (tarayıcı/tarayıcı-botu)');
    const sahte = link.slice(0, -3) + (link.endsWith('AAA') ? 'BBB' : 'AAA');
    r = await post('/api/onay', form({ j: sahte })); assert.equal(r.status, 410); ok('imzası bozuk jeton 410');
    r = await post('/api/onay', form({ j: link })); t = await r.text(); assert.equal(r.status, 200); assert.match(t, /Listedesin/);
    let s = db().prepare("SELECT * FROM abone WHERE email='x@ornek.com'").get();
    assert.equal(s.durum, 'onayli'); assert.equal(s.jeton_ozet, null); assert.equal(s.ad, 'Ali'); assert.equal(s.dil, 'tr'); ok('düğme onaylar: durum onaylı, jeton tek kullanımlık');
    r = await post('/api/onay', form({ j: link })); assert.match(await r.text(), /Zaten listedesin/); ok('aynı bağlantı ikinci kez: "zaten listedesin"');
    const kolonlar = db().prepare('PRAGMA table_info(abone)').all().map((c) => c.name);
    assert.ok(!kolonlar.some((k) => /ip/i.test(k))); ok('abone tablosunda IP alanı yok: ' + kolonlar.join(','));
    const sinir = db().prepare('SELECT anahtar FROM sinir').all();
    assert.ok(sinir.length > 0 && sinir.every((x) => !/127\.0\.0\.1|yerel|ornek/.test(x.anahtar))); ok('oran sınırı anahtarları yalnız özet');

    const yerel = d1Dosyasi(durum);
    writeFileSync(join(durum, 'en.txt'), 'Hello.'); writeFileSync(join(durum, 'tr.txt'), 'Merhaba.');
    const kuru = execFileSync('python3', ['scripts/mektup-gonder.py', '--konu-en', 'L1', '--konu-tr', 'M1', '--en', join(durum, 'en.txt'), '--tr', join(durum, 'tr.txt'), '--yerel-sqlite', yerel],
      { env: { ...process.env, MEKTUP_HMAC: KEY, SITE_URL: B }, encoding: 'utf8' });
    assert.match(kuru, /KURU ÇALIŞTIRMA/); assert.match(kuru, /Onaylı abone: 1 \(en: 0, tr: 1\)/); assert.doesNotMatch(kuru, /x@ornek\.com/); assert.match(kuru, /okur@example\.invalid/); assert.match(kuru, /List-Unsubscribe-Post: List-Unsubscribe=One-Click/); assert.match(kuru, /^List-Unsubscribe: <http[^\s>]+\/api\/cik\?j=[A-Za-z0-9_\-.]+>\r?$/m);
    ok('mektup-gonder.py kuru çalışır, yalnız onaylı aboneyi sayar, örnekte gerçek adres yok, çıkış başlığı tek satır');
    r = await post('/api/abone', form({ dil: 'en', email: 'x@ornek.com' })); assert.equal(r.status, 303);
    assert.equal(db().prepare("SELECT durum FROM abone WHERE email='x@ornek.com'").get().durum, 'onayli'); ok('onaylı adrese yeniden kayıt onayı geri almaz');
    const eskiKimlik = db().prepare("SELECT kimlik FROM abone WHERE email='x@ornek.com'").get().kimlik;
    const cik = cikJetonu(eskiKimlik, 'tr');
    r = await fetch(B + '/api/cik?j=' + encodeURIComponent(cik)); t = await r.text(); assert.match(t, /Listeden çık/); assert.match(t, /x@ornek\.com/);
    assert.equal(db().prepare('SELECT COUNT(*) n FROM abone').get().n, 1); ok('Python\'un imzaladığı çıkış bağlantısını sayfa tanır; açmak silmez');
    r = await fetch(B + '/api/cik', { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Origin: 'https://kotu.example' }, body: form({ j: cik }) });
    assert.equal(r.status, 403); ok('başka kökenden çıkış formu 403 (tek tık isteği değilse)');
    r = await fetch(B + '/api/cik?j=' + encodeURIComponent(cik), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'List-Unsubscribe=One-Click' });
    assert.equal(r.status, 200); assert.equal(db().prepare("SELECT COUNT(*) n FROM abone WHERE email='x@ornek.com'").get().n, 0); ok('RFC 8058 tek tık POST adresi hemen siler');
    const bos = execFileSync('python3', ['scripts/mektup-gonder.py', '--konu-en', 'L1', '--konu-tr', 'M1', '--en', join(durum, 'en.txt'), '--tr', join(durum, 'tr.txt'), '--yerel-sqlite', yerel], { env: { ...process.env, MEKTUP_HMAC: KEY }, encoding: 'utf8' });
    assert.match(bos, /Gönderilecek kimse yok/); ok('liste boşken gönderici "gönderilecek kimse yok" der ve çıkar');
    // Signs up again later: a new subscription, which the old letter's leave link cannot remove.
    db().close();
    await new Promise((r) => setTimeout(r, 200));
    r = await post('/api/abone', form({ dil: 'tr', email: 'x@ornek.com' })); assert.equal(r.status, 303);
    await post('/api/onay', form({ j: await sonLink() }));
    const yeni = db().prepare("SELECT kimlik, durum FROM abone WHERE email='x@ornek.com'").get();
    assert.equal(yeni.durum, 'onayli'); assert.notEqual(yeni.kimlik, eskiKimlik);
    r = await fetch(B + '/api/cik?j=' + encodeURIComponent(cik), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'List-Unsubscribe=One-Click' });
    assert.equal(db().prepare("SELECT COUNT(*) n FROM abone WHERE email='x@ornek.com'").get().n, 1); ok('eski mektubun çıkış bağlantısı sonraki aboneliği silmez');
    r = await fetch(B + '/api/abone?tamam=1&dil=en'); assert.equal(r.headers.get('x-frame-options'), 'DENY'); assert.match(r.headers.get('content-security-policy') || '', /frame-ancestors 'none'/); ok('fonksiyon sayfaları güvenlik başlıklarını taşır');

    // The two buttons in a real browser: it decides the Origin header itself, from the page's Referrer-Policy.
    r = await post('/api/abone', form({ dil: 'tr', email: 'tarayici@ornek.com' })); assert.equal(r.status, 303);
    const tb = await chromium.launch();
    try {
      const sf = await tb.newPage();
      await sf.goto(B + '/api/onay?j=' + encodeURIComponent(await sonLink()));
      await Promise.all([sf.waitForNavigation(), sf.click('button[type=submit]')]);
      assert.match(await sf.content(), /Listedesin/);
      const kim = db().prepare("SELECT kimlik, durum FROM abone WHERE email='tarayici@ornek.com'").get(); assert.equal(kim.durum, 'onayli'); ok('gerçek tarayıcıda onay düğmesi çalışır');
      await sf.goto(B + '/api/cik?j=' + encodeURIComponent(cikJetonu(kim.kimlik, 'tr')));
      await Promise.all([sf.waitForNavigation(), sf.click('button[type=submit]')]);
      assert.equal(db().prepare("SELECT COUNT(*) n FROM abone WHERE email='tarayici@ornek.com'").get().n, 0); ok('gerçek tarayıcıda çıkış düğmesi siler');
    } finally { await tb.close(); }

    let son;
    for (let i = 0; i < 10; i++) { son = await post('/api/abone', form({ dil: 'en', email: `z${i}@ornek.com` })); }
    assert.equal(son.status, 429); ok('aynı IP bir saatte 8 denemeden sonra 429');
  } finally {
    try { process.kill(-p.pid, 'SIGTERM'); } catch {} // the whole group: wrangler leaves workerd behind otherwise
    smtp?.srv.close();
  }
}

const sonuc = await Promise.allSettled([calistir('sahte'), calistir('smtp')]);
for (const x of sonuc) if (x.status === 'rejected') console.error(x.reason);
console.log(`\n${gecti} kontrol geçti.`);
process.exit(sonuc.some((x) => x.status === 'rejected') ? 1 : 0);
