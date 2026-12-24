// Leaving the list. Every letter carries /api/cik?j=… in its text and in the List-Unsubscribe header.
// The token names one subscription (random id), not the address: a link from an old letter cannot remove
// a later sign-up. GET shows a button; POST deletes the row at once. Two POSTs are accepted: the page's
// own form (same origin), and a mail app's RFC 8058 one-click request ("List-Unsubscribe=One-Click").
import { hazirla, jetonCoz, dilSec, sayfa, kacir, siteAdresi, GUVENLIK } from '../_lib/ortak.js';
import { M } from '../_lib/metin.js';

export async function onRequestGet({ request, env }) {
  const jeton = new URL(request.url).searchParams.get('j') || '';
  const v = await jetonCoz(env, jeton, 'cik');
  const dil = dilSec(v?.d);
  const t = M[dil];
  if (!v) return sayfa(dil, t.gecersizBaslik, t.gecersiz, 410);
  await hazirla(env);
  const satir = await env.DB.prepare('SELECT email FROM abone WHERE kimlik = ?').bind(v.k).first();
  if (!satir) return sayfa(dil, t.ciktiBaslik, t.cikti);
  return sayfa(dil, t.cikBaslik, t.cikSoru(kacir(satir.email)) +
    `<form method="post" action="/api/cik"><input type="hidden" name="j" value="${kacir(jeton)}"><button class="btn" type="submit">${t.cikDugme} <span aria-hidden="true">→</span></button></form>`);
}

export async function onRequestPost({ request, env }) {
  let jeton = new URL(request.url).searchParams.get('j') || '';
  let tekTik = false;
  try {
    const f = await request.formData();
    if (f.get('j')) jeton = String(f.get('j'));
    tekTik = f.get('List-Unsubscribe') === 'One-Click';
  } catch {}
  const origin = request.headers.get('Origin');
  const ayniKok = origin === new URL(request.url).origin || origin === siteAdresi(env, request);
  if (!tekTik && !ayniKok) return new Response('Forbidden', { status: 403 });
  const v = await jetonCoz(env, jeton, 'cik');
  const dil = dilSec(v?.d);
  const t = M[dil];
  if (!v) return sayfa(dil, t.gecersizBaslik, t.gecersiz, 410);
  await hazirla(env);
  await env.DB.prepare('DELETE FROM abone WHERE kimlik = ?').bind(v.k).run();
  if (tekTik) return new Response('OK', { status: 200, headers: GUVENLIK });
  return sayfa(dil, t.ciktiBaslik, t.cikti);
}
