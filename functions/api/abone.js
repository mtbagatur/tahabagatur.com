// POST /api/abone: sign up for the monthly letter (plain form POST, works without JavaScript).
// Every valid address gets the same quick answer (303 to GET /api/abone?tamam=1), whether it is new,
// waiting, confirmed, rate-limited or the mail fails: the form cannot tell who is on the list. The
// confirmation e-mail goes out after the answer (waitUntil), so timing does not tell either.
import { hazirla, sinirda, jetonYap, sha256, temiz, gecerliEposta, dilSec, sayfa, siteAdresi, yonlendir, IP_SINIRI, TEKRAR_ONAY, ONAY_SURESI, GUNLUK_EPOSTA } from '../_lib/ortak.js';
import { gonder } from '../_lib/posta.js';
import { M } from '../_lib/metin.js';

const tamam = (site, dil) => yonlendir(`${site}/api/abone?tamam=1&dil=${dil}`);

export async function onRequestPost({ request, env, waitUntil }) {
  const site = siteAdresi(env, request);
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin && origin !== site) return new Response('Forbidden', { status: 403 });
  let f;
  try { f = await request.formData(); } catch { return new Response('Bad request', { status: 400 }); }
  const dil = dilSec(f.get('dil'));
  const t = M[dil];
  // Honeypot: people never see this field; anything in it is a bot. It gets the normal answer.
  if (temiz(f.get('web'), 200)) return tamam(site, dil);
  const email = temiz(f.get('email'), 254).toLowerCase();
  const ad = temiz(f.get('ad'), 80) || null;
  if (!gecerliEposta(email)) return sayfa(dil, t.hataBaslik, t.adresHatali, 400);

  await hazirla(env);
  const ip = request.headers.get('CF-Connecting-IP') || 'yerel';
  if (!(await sinirda(env, 'ip', ip, IP_SINIRI))) return sayfa(dil, t.hataBaslik, t.cokFazla, 429);
  if (!(await sinirda(env, 'adres', email, [5, 86400]))) return tamam(site, dil);

  // One statement decides: a new row, or a waiting row whose last e-mail is older than a day. A confirmed
  // row is never touched, so a sign-up racing a confirmation cannot undo it.
  const simdi = new Date(), iso = simdi.toISOString();
  const nonce = crypto.randomUUID();
  const satir = await env.DB.prepare(
    `INSERT INTO abone (kimlik, email, ad, dil, durum, jeton_ozet, olusturma, son_onay_epostasi) VALUES (?, ?, ?, ?, 'beklemede', ?, ?, ?)
     ON CONFLICT(email) DO UPDATE SET ad = excluded.ad, dil = excluded.dil, jeton_ozet = excluded.jeton_ozet, son_onay_epostasi = excluded.son_onay_epostasi
       WHERE abone.durum = 'beklemede' AND (abone.son_onay_epostasi IS NULL OR abone.son_onay_epostasi < ?)
     RETURNING kimlik`
  ).bind(crypto.randomUUID(), email, ad, dil, await sha256(nonce), iso, iso, new Date(simdi - TEKRAR_ONAY * 1000).toISOString()).first();
  if (!satir) return tamam(site, dil);
  if (!(await sinirda(env, 'gun', 'hepsi', [GUNLUK_EPOSTA, 86400]))) {
    await env.DB.prepare('UPDATE abone SET son_onay_epostasi = NULL WHERE kimlik = ?').bind(satir.kimlik).run();
    return tamam(site, dil);
  }

  const jeton = await jetonYap(env, { t: 'onay', k: satir.kimlik, n: nonce, d: dil, x: Math.floor(simdi / 1000) + ONAY_SURESI });
  const link = `${site}/api/onay?j=${encodeURIComponent(jeton)}`;
  const is = gonder(env, { to: email, subject: t.postaKonu, text: t.posta(ad, link) }).catch(async (e) => {
    console.error('onay e-postası gönderilemedi: ' + (e.code || e.name || 'hata')); // no address, no server text
    await env.DB.prepare('UPDATE abone SET son_onay_epostasi = NULL WHERE kimlik = ?').bind(satir.kimlik).run();
  });
  if (waitUntil) waitUntil(is); else await is;
  return tamam(site, dil);
}

export async function onRequestGet({ request }) {
  const u = new URL(request.url);
  const dil = dilSec(u.searchParams.get('dil'));
  if (u.searchParams.get('tamam') === '1') return sayfa(dil, M[dil].tamamBaslik, M[dil].tamam);
  return yonlendir(`${u.origin}${dil === 'tr' ? '/tr/' : '/'}#letter`);
}
