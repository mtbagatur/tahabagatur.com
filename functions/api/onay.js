// GET /api/onay?j=… shows a button; POST confirms. A GET alone never confirms: mail scanners open links.
import { hazirla, jetonCoz, sha256, dilSec, sayfa, kacir, siteAdresi } from '../_lib/ortak.js';
import { M } from '../_lib/metin.js';

async function oku(env, jeton) {
  const v = await jetonCoz(env, jeton, 'onay');
  if (!v) return { v: null };
  await hazirla(env);
  const satir = await env.DB.prepare('SELECT email, durum, jeton_ozet FROM abone WHERE kimlik = ?').bind(v.k).first();
  return { v, satir, eslesir: !!satir && satir.jeton_ozet === await sha256(v.n) };
}

export async function onRequestGet({ request, env }) {
  const jeton = new URL(request.url).searchParams.get('j') || '';
  const { v, satir, eslesir } = await oku(env, jeton);
  const dil = dilSec(v?.d);
  const t = M[dil];
  if (satir?.durum === 'onayli') return sayfa(dil, t.zatenBaslik, t.zaten);
  if (!v || !eslesir || satir.durum !== 'beklemede') return sayfa(dil, t.gecersizBaslik, t.gecersiz, 410);
  return sayfa(dil, t.onayBaslik, t.onaySoru(kacir(satir.email)) +
    `<form method="post" action="/api/onay"><input type="hidden" name="j" value="${kacir(jeton)}"><button class="btn" type="submit">${t.onayDugme} <span aria-hidden="true">→</span></button></form>`);
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin && origin !== siteAdresi(env, request)) return new Response('Forbidden', { status: 403 });
  let jeton = '';
  try { jeton = String((await request.formData()).get('j') || ''); } catch {}
  const { v, satir, eslesir } = await oku(env, jeton);
  const dil = dilSec(v?.d);
  const t = M[dil];
  if (satir?.durum === 'onayli') return sayfa(dil, t.zatenBaslik, t.zaten);
  if (!v || !eslesir || satir.durum !== 'beklemede') return sayfa(dil, t.gecersizBaslik, t.gecersiz, 410);
  const r = await env.DB.prepare(`UPDATE abone SET durum = 'onayli', onay_tarihi = ?, jeton_ozet = NULL WHERE kimlik = ? AND durum = 'beklemede' AND jeton_ozet = ?`)
    .bind(new Date().toISOString(), v.k, await sha256(v.n)).run();
  if (!r.meta.changes) return sayfa(dil, t.gecersizBaslik, t.gecersiz, 410);
  return sayfa(dil, t.onaylandiBaslik, t.onaylandi);
}
