/* Home pages: nine stones, a pile that becomes an arch when the orange keystone is touched or dragged. Drawn on a canvas.
   No cookie, no network; that the bridge stands is remembered on this device only (localStorage, key tb-kopru).
   Birim: kemerin merkezi (0,0), y yukarı. Dış yarıçap 160, iç 110, dokuz taş, her biri 20°. */
(function () {
'use strict';
var doc = document, root = doc.documentElement, TR = root.lang === 'tr';
var yer = doc.getElementById('yer'), cv = doc.getElementById('tuval'), tasBtn = doc.getElementById('tas');
var sozEl = doc.getElementById('soz'), olcuEl = doc.getElementById('olcu'), bastanBtn = doc.getElementById('bastan');

function olay(n) { try { doc.dispatchEvent(new CustomEvent('kopru:' + n)); } catch (e) {} }
if (!cv || !cv.getContext) return;
var ctx = cv.getContext('2d');
var RM = matchMedia('(prefers-reduced-motion: reduce)');
var S_ = TR ? {
  yigin: 'Turuncu taşa dokun.', kopru: 'Taşlar aynı. Düzen farklı.', duruyor: 'Köprün duruyor.',
  mat: '<b>9 × 20° = 180°.</b> Yük taştan taşa iner.',
  bekle: 'Kilit taşı en son.', al: 'Turuncu taşı al, köprüyü kur', goster: 'Kemerin matematiğini göster'
} : {
  yigin: 'Touch the orange stone.', kopru: 'The same stones, in a different order.', duruyor: 'Your bridge is standing.',
  mat: '<b>9 × 20° = 180°.</b> The load goes down from stone to stone.',
  bekle: 'The keystone goes in last.', al: 'Pick up the orange stone and build the bridge', goster: 'Show the math of the arch'
};

/* ---------- Geometri ---------- */
var RO = 160, RI = 110, HA = Math.PI / 18, N = 9, SEG = 8, KEY = 8;
var RC = (2 / 3) * (RO * RO * RO - RI * RI * RI) / (RO * RO - RI * RI) * Math.sin(HA) / HA;
var LOC = [];
(function () {
  var i, f;
  for (i = 0; i <= SEG; i++) { f = Math.PI / 2 + HA - 2 * HA * i / SEG; LOC.push([RO * Math.cos(f), RO * Math.sin(f) - RC]); }
  for (i = 0; i <= SEG; i++) { f = Math.PI / 2 - HA + 2 * HA * i / SEG; LOC.push([RI * Math.cos(f), RI * Math.sin(f) - RC]); }
})();
/* Yığın: dokuz taş rastgele açılarla bırakılıp fizik benzetimiyle dinlendirildi (matter-js, çevrimdışı, tohum 165). */
var PILE = [[66.02, 23.73, -1.3956], [-45.2, 23.73, 1.3952], [-1.5, 59.46, -3.448], [-93.68, 27.74, 0.0015], [-90.29, 76.67, -3.1511],
  [50.83, 69.94, -2.8421], [-148.27, 24.28, -3.1224], [149.84, 27.71, -6.2831], [3.67, 112.22, -5.1933]];
/* Diziliş sırası: üstte ve boşta duran önce kalkar; her taş, altındaki yer dolmuşken oturur. [yığın taşı, kemer yeri] */
var ORDER = [[7, 8], [4, 7], [3, 6], [6, 0], [5, 1], [2, 2], [1, 3], [0, 5]];
var SLOTOF = []; ORDER.forEach(function (o) { SLOTOF[o[0]] = o[1]; }); SLOTOF[KEY] = 4;
function near(a, ref) { while (a - ref > Math.PI) a -= 2 * Math.PI; while (a - ref < -Math.PI) a += 2 * Math.PI; return a; }
function slotPose(i, ref) { var f = (170 - 20 * i) * Math.PI / 180; return [RC * Math.cos(f), RC * Math.sin(f), near(f - Math.PI / 2, ref || 0)]; }
var HOVER = [0, RC + 52, 0];
function rnd(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
/* Her taşın kenarı biraz farklı: yalnız içe doğru yenir, bu yüzden kemerde taşlar üst üste binmez; kalan incecik aralık derzdir. */
function kenar(k) {
  var r = rnd(k * 9173 + 77), out = [], i, n = LOC.length, ph = r() * 6, amp = 0.35 + r() * 0.35;
  for (i = 0; i < n; i++) {
    var l = LOC[i], d = Math.sqrt(l[0] * l[0] + l[1] * l[1]), e = 0.25 + amp * (0.5 + 0.5 * Math.sin(i * 1.7 + ph)) + r() * 0.3;
    out.push([l[0] * (1 - e / d), l[1] * (1 - e / d)]);
  }
  [0, SEG, SEG + 1, 2 * SEG + 1].forEach(function (c) {          // köşe kırıkları
    if (r() < 0.55) { var l = out[c], d = Math.sqrt(l[0] * l[0] + l[1] * l[1]), e = 1.2 + r() * 2.2; out[c] = [l[0] * (1 - e / d), l[1] * (1 - e / d)]; }
  });
  return out;
}
var stones = PILE.map(function (p, k) {
  var sp = slotPose(SLOTOF[k], p[2]);
  return { k: k, pile: p, slot: sp, x: p[0], y: p[1], a: p[2], tw: null, placed: false, loc: kenar(k), pts: new Array(LOC.length), spr: null };
});
var key = stones[KEY];

/* İtki çizgisi: kendi ağırlığı altındaki kemerde yükün izlediği yol. Çizgi taşın içinde kalıyorsa kemer durur. */
var THRUST = (function () {
  var half = HA / 2, rk = (2 / 3) * (RO * RO * RO - RI * RI * RI) / (RO * RO - RI * RI) * Math.sin(half) / half;
  var ws = [[0.5, rk * Math.cos(85 * Math.PI / 180)]], mid = (RO + RI) / 2, best = null;
  [70, 50, 30, 10].forEach(function (d) { ws.push([1, RC * Math.cos(d * Math.PI / 180)]); });
  for (var y0 = RI + 6; y0 <= RO - 6; y0 += 1) for (var H = 0.3; H <= 5; H += 0.02) {
    var W = 0, Mx = 0, worst = Math.abs(y0 - mid), pts = [[0, y0]];
    for (var j = 0; j < 5; j++) {
      W += ws[j][0]; Mx += ws[j][0] * ws[j][1];
      var b = (80 - 20 * j) * Math.PI / 180, xb = Mx / W, s = (y0 * Math.cos(b) - xb * Math.sin(b)) / (H * Math.sin(b) + W * Math.cos(b));
      var px = xb + s * H, py = y0 - s * W, r = Math.sqrt(px * px + py * py);
      worst = Math.max(worst, Math.abs(r - mid)); pts.push([px, py]);
    }
    if (!best || worst < best.worst) best = { worst: worst, pts: pts, H: H, y0: y0 };
  }
  return best;
})();

/* ---------- Durum ---------- */
var durum = 'yigin';            // yigin | kuruluyor | kopru | donuyor
var keyMode = 'pile';           // pile | lift | hover | hand | seat | locked
var W = 0, Hh = 0, DPR = 1, S = 1, CX = 0, GY = 0, cvLeft = 0, CETVEL = false;
var thuds = [], lockAt = -1e9, mathAt = -1e9, mathStatic = false, buildAt = 0, lift = 0, liftT = 0, mix = 1, mixT = 1, mixAt = 0;
var centerA = 0, built = 0, released = false, raf = 0, last = 0, grab = null, moved = false, hoverOn = false;
var LIGHT = null;
function now() { return performance.now(); }
function ease3(u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
function easeOut(u) { return 1 - Math.pow(1 - u, 4); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

/* ---------- Işık: ziyaretçinin saati ---------- */
var SPRV = 0;
function isik() {       // ışık sitenin temasına bakar: gündüz buz mavisi kesme taş, gece fener gibi yanan kilit taşı
  var gece = root.classList.contains('is-dark'), L = { gece: gece }, eski = LIGHT && LIGHT.ton;
  if (gece) {
    L.sx = -0.36; L.sy = 0.17; L.lx = 0.45; L.ly = 0.89; L.golge = '0,2,12'; L.ga = 0.5; L.ton = 'gece';
    L.tas = { taban: '#2c3f70', acik: '#4a5f93', koyu: '#131f42', kenar: 'rgba(115,169,225,.75)' };
    L.kor = { taban: '#f3a253', acik: '#ffd596', koyu: '#b85f1c', kenar: 'rgba(120,52,8,.9)' };
    L.parlak = 'rgba(200,216,245,'; L.koyu = 'rgba(2,6,22,';
    L.cizgi = '#e8edf3'; L.zemin = '#73a9e1'; L.ince = 'rgba(172,188,209,.75)'; L.pas = '#ef9b50'; L.kagit = '#040e2a'; L.su = '90,140,200';
  } else {
    L.sx = -0.4; L.sy = 0.16; L.lx = 0.5; L.ly = 0.866; L.golge = '6,41,62'; L.ga = 0.2; L.ton = 'gun';
    L.tas = { taban: '#c2dce6', acik: '#f1fafc', koyu: '#5e96b0', kenar: 'rgba(54,132,164,.95)' };
    L.kor = { taban: '#dc9267', acik: '#f4c3a2', koyu: '#9a3f10', kenar: 'rgba(170,69,17,.95)' };
    L.parlak = 'rgba(247,253,254,'; L.koyu = 'rgba(6,41,62,';
    L.cizgi = '#023560'; L.zemin = '#3684a4'; L.ince = 'rgba(54,132,164,.7)'; L.pas = '#aa4511'; L.kagit = '#edf8fb'; L.su = '54,132,164';
  }
  LIGHT = L;
  if (eski !== L.ton) SPRV++;
}

/* ---------- Taş: kesme taş yüzü bir kez boyanır, sonra yalnız döndürülür ---------- */
var SPU = 4, SPW = 72;          // birim başına piksel, kare kenarı (birim)
function tasBoya(st, L) {
  var pal = st.k === KEY ? L.kor : L.tas, r = rnd(st.k * 4099 + 5), c = doc.createElement('canvas'), n = SPW * SPU, g = c.getContext('2d'), i, p = st.loc;
  c.width = c.height = n;
  g.setTransform(SPU, 0, 0, -SPU, n / 2, n / 2);       // yerel birim, y yukarı
  function yolL(sc) { g.beginPath(); g.moveTo(p[0][0] * sc, p[0][1] * sc); for (var j = 1; j < p.length; j++) g.lineTo(p[j][0] * sc, p[j][1] * sc); g.closePath(); }
  yolL(1); g.fillStyle = pal.taban; g.fill(); g.save(); g.clip();
  /* taşın kendi lekeleri */
  for (i = 0; i < 16; i++) {
    var bx = (r() - 0.5) * 60, by = (r() - 0.5) * 56, br = 8 + r() * 20, rg = g.createRadialGradient(bx, by, 0, bx, by, br), d = r() < 0.5;
    rg.addColorStop(0, d ? pal.koyu : pal.acik); rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalAlpha = d ? 0.07 + r() * 0.07 : 0.2 + r() * 0.2; g.fillStyle = rg; g.fillRect(bx - br, by - br, 2 * br, 2 * br);
  }
  /* tortu damarı */
  var da = (r() - 0.5) * 0.6;
  for (i = 0; i < 4; i++) {
    var oy = (r() - 0.5) * 46; g.globalAlpha = 0.06 + r() * 0.06; g.strokeStyle = r() < 0.6 ? pal.koyu : pal.acik; g.lineWidth = 0.8 + r() * 2.4;
    g.beginPath(); for (var x = -36; x <= 36; x += 6) { var yy = oy + Math.sin(x * 0.11 + i * 2.1) * 1.6 + x * da * 0.4; if (x === -36) g.moveTo(x, yy); else g.lineTo(x, yy); } g.stroke();
  }
  /* murç izleri: orta yüz kaba yonulur */
  var yon = r() * Math.PI;
  for (i = 0; i < 230; i++) {
    var px = (r() - 0.5) * 50, py = (r() - 0.5) * 46, a = yon + (r() - 0.5) * 1.5, ln = 0.8 + r() * 2.2, cx = Math.cos(a) * ln, cy = Math.sin(a) * ln;
    g.lineCap = 'round'; g.lineWidth = 0.35 + r() * 0.5;
    g.globalAlpha = 0.24 + r() * 0.26; g.strokeStyle = pal.koyu; g.beginPath(); g.moveTo(px, py); g.lineTo(px + cx, py + cy); g.stroke();
    g.globalAlpha = 0.18 + r() * 0.2; g.strokeStyle = pal.acik; g.beginPath(); g.moveTo(px + 0.45, py - 0.45); g.lineTo(px + cx + 0.45, py + cy - 0.45); g.stroke();
  }
  /* kum tanesi */
  for (i = 0; i < 620; i++) { g.globalAlpha = 0.1 + r() * 0.22; g.fillStyle = r() < 0.55 ? pal.koyu : pal.acik; var s = 0.22 + r() * 0.34; g.fillRect((r() - 0.5) * 62, (r() - 0.5) * 58, s, s); }
  /* gözenek */
  for (i = 0; i < 9; i++) { var qx = (r() - 0.5) * 48, qy = (r() - 0.5) * 44, qr = 0.5 + r() * 0.9; g.globalAlpha = 0.34; g.fillStyle = pal.koyu; g.beginPath(); g.arc(qx, qy, qr, 0, 7); g.fill(); g.globalAlpha = 0.5; g.fillStyle = pal.acik; g.beginPath(); g.arc(qx + 0.35, qy - 0.45, qr * 0.7, 0, 7); g.fill(); }
  /* doku hafif kalsın: sitenin düz çizim diline yakın */
  g.globalAlpha = L.gece ? 0.25 : 0.5; g.fillStyle = pal.taban; g.fillRect(-36, -36, 72, 72);
  /* kenar bandı: ustanın düz bıraktığı çerçeve */
  g.globalAlpha = 0.4; g.strokeStyle = pal.taban; g.lineWidth = 8; g.lineJoin = 'round'; yolL(1); g.stroke();
  g.globalAlpha = 0.16; g.strokeStyle = pal.acik; g.lineWidth = 4; yolL(1); g.stroke();
  g.globalAlpha = 0.22; g.strokeStyle = pal.koyu; g.lineWidth = 0.5; yolL(0.83); g.stroke();
  g.globalAlpha = 0.3; g.strokeStyle = pal.acik; g.lineWidth = 0.5; g.save(); g.translate(0.4, -0.4); yolL(0.83); g.stroke(); g.restore();
  g.restore();
  g.globalAlpha = 1; g.strokeStyle = pal.kenar; g.lineWidth = 1.25; g.lineJoin = 'round'; yolL(1); g.stroke();
  return c;
}
var sprV = -1;
function sprites() { if (sprV === SPRV) return; sprV = SPRV; stones.forEach(function (st) { st.spr = tasBoya(st, LIGHT); }); }

/* ---------- Yerleşim ---------- */
var ANA = { cv: cv, ctx: ctx };
function gor(v) { ctx = v.ctx; S = v.S; CX = v.CX; GY = v.GY; W = v.W; Hh = v.H; DPR = v.dpr; }
function olc() {
  CETVEL = yer.getAttribute('data-zemin') === 'cetvel';
  var r = yer.getBoundingClientRect(), vw = root.clientWidth, kx = parseFloat(getComputedStyle(yer).getPropertyValue('--kx')) || 0.5, v = ANA;
  v.dpr = Math.min(window.devicePixelRatio || 1, 2);
  v.W = vw; v.H = Math.round(r.height); cvLeft = -r.left;
  cv.style.left = cvLeft + 'px'; cv.style.width = v.W + 'px'; cv.style.height = v.H + 'px';
  cv.width = Math.round(v.W * v.dpr); cv.height = Math.round(v.H * v.dpr);
  var availW = 2 * Math.min(kx, 1 - kx) * vw;
  v.S = clamp(Math.min(availW / 372, v.H / 262), 0.6, parseFloat(getComputedStyle(yer).getPropertyValue('--olcek')) || 2.1);
  v.CX = kx * vw; v.GY = v.H - 44 * v.S;
  if (CETVEL) {                           // cetvel zemindir: yığın cetvelin üstünde, onun sınırları içinde durur
    var zi = yer.querySelector('.zi'), zr = zi ? zi.getBoundingClientRect() : null;
    if (zr && zr.width) {
      var genis = vw >= 860, mx = parseFloat(getComputedStyle(yer).getPropertyValue('--olcek')) || 2.1;
      v.S = clamp(Math.min(zr.width / 366, genis ? mx : v.H / 250), 0.6, mx);
      v.CX = genis ? zr.right - 182 * v.S : zr.left + zr.width / 2;
      v.GY = genis ? v.H - 72 : v.H - 50;
    }
    yer.style.setProperty('--gy', v.GY + 'px');
  }
  ciz(now()); yan(); olay('olcu');
}
function X(x) { return CX + x * S; }
function Y(y) { return GY - y * S; }

/* ---------- Hareket ---------- */
function tween(st, to, o) {
  var from = [st.x, st.y, st.a], ctrl = o.ctrl || [(from[0] + to[0]) / 2, Math.max(from[1], to[1]) + 34];
  st.tw = { from: from, to: [to[0], to[1], near(to[2], from[2])], ctrl: ctrl, t0: o.t0, dur: o.dur, kind: o.kind, done: o.done };
}
function adim(st, t) {
  var tw = st.tw; if (!tw) return false;
  var u = (t - tw.t0) / tw.dur; if (u < 0) return true; if (u > 1) u = 1;
  var s, ra;
  if (tw.kind === 'yer') {        // taşı: süzül, yerin biraz üstünde dur, ağırlığıyla otur
    s = u < 0.84 ? 0.93 * ease3(u / 0.84) : 0.93 + 0.07 * Math.pow((u - 0.84) / 0.16, 2); ra = ease3(Math.min(u / 0.84, 1));
  } else if (tw.kind === 'in') { s = u * u * (1.7 - 0.7 * u); ra = s; }   // indir: yerçekimi
  else { s = ease3(u); ra = s; }
  var a = 1 - s, f = tw.from, c = tw.ctrl, e = tw.to;
  st.x = a * a * f[0] + 2 * a * s * c[0] + s * s * e[0];
  st.y = a * a * f[1] + 2 * a * s * c[1] + s * s * e[1];
  st.a = f[2] + (e[2] - f[2]) * ra;
  if (u >= 1) { var d = tw.done; st.tw = null; st.x = e[0]; st.y = e[1]; st.a = e[2]; if (d) d(t); return false; }
  return true;
}
function kur(elde) {
  if (durum !== 'yigin') return;
  if (RM.matches) return kurSakin();
  durum = 'kuruluyor'; yer.setAttribute('data-durum', durum); released = !elde; buildAt = now(); liftT = 0;
  var t0 = buildAt + 260;
  ORDER.forEach(function (o, j) {
    var st = stones[o[0]], to = st.slot, f = (170 - 20 * o[1]) * Math.PI / 180;
    tween(st, to, { t0: t0 + j * 300, dur: 760, kind: 'yer', ctrl: [to[0] + Math.cos(f) * 42 + (st.pile[0] - to[0]) * 0.25, to[1] + Math.sin(f) * 30 + 66],
      done: function (t) { st.placed = true; thuds.push([t, 0.7]); if (j === 7) hazir(t); } });
  });
  if (!elde) { keyMode = 'lift'; tween(key, HOVER, { t0: buildAt, dur: 420, kind: 'git', ctrl: [(key.x + HOVER[0]) / 2, HOVER[1] + 6], done: function () { keyMode = 'hover'; } }); }
  yaz(S_.bekle, '', false);
  kos();
}
var sekizHazir = false;
function hazir() { sekizHazir = true; if (released && keyMode !== 'seat') oturt(); }
function oturt() {
  if (keyMode === 'seat' || keyMode === 'locked') return;
  key.tw = null; keyMode = 'seat';
  var above = [0, Math.max(key.y, key.slot[1] + 30)];
  tween(key, key.slot, { t0: now(), dur: 380 + Math.min(260, Math.abs(key.x) * 3), kind: 'in', ctrl: [0, above[1]], done: kilit });
  kos();
}
function kilit(t) {
  keyMode = 'locked'; key.placed = true; durum = 'kopru'; sekizHazir = false;
  thuds.push([t, 2.1]); lockAt = t; mathAt = t + 420; mathStatic = false;
  yer.setAttribute('data-durum', durum); tasBtn.textContent = S_.goster;
  try { localStorage.setItem('tb-kopru', JSON.stringify({ t: Date.now() })); } catch (e) {}
  matYaz(); olay('kuruldu');
}
function kurSakin() {       // hareket azaltılmışsa: taşlar uçmaz, iki çizim arasında yumuşak geçiş
  stones.forEach(function (st) { st.x = st.slot[0]; st.y = st.slot[1]; st.a = st.slot[2]; st.placed = true; });
  mix = 0; mixT = 1; mixAt = now(); keyMode = 'locked'; durum = 'kopru'; lockAt = -1e9; mathAt = now() + 200; mathStatic = true;
  yer.setAttribute('data-durum', durum); tasBtn.textContent = S_.goster;
  try { localStorage.setItem('tb-kopru', JSON.stringify({ t: Date.now() })); } catch (e) {}
  matYaz(); kos(); olay('kuruldu');
}
function bastan() {
  if (durum !== 'kopru') return;
  try { localStorage.removeItem('tb-kopru'); } catch (e) {}
  mathAt = -1e9; lockAt = -1e9; tasBtn.textContent = S_.al; olay('yigin');
  if (RM.matches) {
    stones.forEach(function (st) { st.x = st.pile[0]; st.y = st.pile[1]; st.a = st.pile[2]; st.placed = false; });
    keyMode = 'pile'; durum = 'yigin'; mix = 0; mixT = 1; mixAt = now(); mixRev = true;
    yer.setAttribute('data-durum', durum); yaz(S_.yigin, '', false); kos(); return;
  }
  durum = 'donuyor'; yer.setAttribute('data-durum', durum);
  var t0 = now(), seq = ORDER.slice().reverse(), n = 0;
  key.placed = false; keyMode = 'lift';
  tween(key, HOVER, { t0: t0, dur: 300, kind: 'git', ctrl: [0, HOVER[1]] });
  seq.forEach(function (o, j) {
    var st = stones[o[0]]; st.placed = false;
    tween(st, st.pile, { t0: t0 + 160 + j * 95, dur: 620, kind: 'git', ctrl: [(st.x + st.pile[0]) / 2, Math.max(st.y, st.pile[1]) + 48], done: function (t) { thuds.push([t, 0.4]); if (++n === 8) tween(key, key.pile, { t0: t, dur: 380, kind: 'in', ctrl: [key.pile[0], HOVER[1]], done: function () { keyMode = 'pile'; durum = 'yigin'; yer.setAttribute('data-durum', durum); bastanBtn.hidden = true; } }); } });
  });
  yaz(S_.yigin, '', false); kos();
}
var mixRev = false;

/* ---------- Yazı ---------- */
/* matematik satırı çizimle birlikte kısa bir an görünür, sonra çekilir */
var matT = 0;
function matYaz() { yaz(S_.kopru, S_.mat, true); clearTimeout(matT); matT = setTimeout(function () { if (durum === 'kopru') yaz(S_.kopru, '', true); }, MAT_SURE + 300); }
var yazT = 0;
function yaz(soz, alt, dugme) {
  clearTimeout(yazT);
  if (sozEl.textContent === soz && olcuEl.innerHTML === alt) { bastanBtn.hidden = !dugme; return; }
  sozEl.setAttribute('data-sol', ''); olcuEl.setAttribute('data-sol', '');
  yazT = setTimeout(function () {
    sozEl.textContent = soz; olcuEl.innerHTML = alt; bastanBtn.hidden = !dugme;
    sozEl.removeAttribute('data-sol'); olcuEl.removeAttribute('data-sol');
  }, RM.matches ? 0 : 200);
}

/* ---------- Çizim ---------- */
function world(st, dy) {
  var c = Math.cos(st.a), s = Math.sin(st.a), p = st.pts, i, l, src = st.loc;
  for (i = 0; i < src.length; i++) { l = src[i]; p[i] = [st.x + c * l[0] - s * l[1], st.y + s * l[0] + c * l[1] + dy]; }
  st.dy = dy; return p;
}
function yol(p) { ctx.beginPath(); ctx.moveTo(X(p[0][0]), Y(p[0][1])); for (var i = 1; i < p.length; i++) ctx.lineTo(X(p[i][0]), Y(p[i][1])); ctx.closePath(); }
var EDGES = [[0, SEG], [SEG, SEG + 1], [SEG + 1, 2 * SEG + 1], [2 * SEG + 1, 2 * SEG + 2]];
function tasCiz(st, p, L, duz) {
  var i, j, h = SPW / 2 * S, cx = 0, cy = 0;
  for (i = 0; i < p.length; i++) { cx += p[i][0]; cy += p[i][1]; } cx /= p.length; cy /= p.length;
  ctx.save(); ctx.translate(X(st.x), Y(st.y + (st.dy || 0))); ctx.rotate(-st.a);
  ctx.drawImage(st.spr, -h, -h, 2 * h, 2 * h); ctx.restore();
  if (duz) return;
  yol(p); ctx.save(); ctx.clip();
  /* ışık taşın yüzünde: bir yanı aydınlık, öbür yanı gölgede */
  var gx = L.lx * 32, gy = L.ly * 32, g = ctx.createLinearGradient(X(cx + gx), Y(cy + gy), X(cx - gx), Y(cy - gy));
  g.addColorStop(0, L.parlak + '.20)'); g.addColorStop(0.5, L.parlak + '0)'); g.addColorStop(0.5, L.koyu + '0)'); g.addColorStop(1, L.koyu + (L.gece ? '.34)' : '.20)'));
  ctx.fillStyle = g; ctx.fillRect(X(cx - 40), Y(cy + 40), 80 * S, 80 * S);
  ctx.lineWidth = 3.4 * S; ctx.lineCap = 'butt';
  for (i = 0; i < 4; i++) {
    var a = EDGES[i][0], b = EDGES[i][1] % p.length, ex = p[b][0] - p[a][0], ey = p[b][1] - p[a][1], n = Math.sqrt(ex * ex + ey * ey) || 1;
    var nd = (ey / n) * L.lx - (ex / n) * L.ly;
    ctx.strokeStyle = nd > 0 ? L.parlak + (0.6 * nd).toFixed(3) + ')' : L.koyu + (0.3 * -nd).toFixed(3) + ')';
    ctx.beginPath(); ctx.moveTo(X(p[a][0]), Y(p[a][1]));
    for (j = a + 1; j <= EDGES[i][1]; j++) ctx.lineTo(X(p[j % p.length][0]), Y(p[j % p.length][1]));
    ctx.stroke();
  }
  ctx.restore();
}
/* gölge: küçük bir ara tuvale çizilip büyütülür, kenarı kendiliğinden yumuşar */
var gb = doc.createElement('canvas'), gbx = gb.getContext('2d');
function golgeCiz(set, alpha, L) {
  var k = 0.25, w = Math.ceil(W * k), h = Math.ceil((Hh - GY + 4) * k) + 2, pass, f;
  if (gb.width !== w || gb.height !== h) { gb.width = w; gb.height = h; }
  for (pass = 0; pass < 2; pass++) {
    f = pass ? 0.3 : 1;                   // uzun gölge, sonra taşın dibindeki koyu temas gölgesi
    gbx.setTransform(1, 0, 0, 1, 0, 0); gbx.clearRect(0, 0, w, h); gbx.fillStyle = 'rgb(' + L.golge + ')'; gbx.beginPath();
    set.forEach(function (pp) {
      for (var j = 0; j < pp.length; j++) { var hh = Math.max(pp[j][1], 0), sx = (X(pp[j][0] + hh * L.sx * f)) * k, sy = (hh * L.sy * (CETVEL ? 0.3 : 1) * f * S + 1.5) * k + 1; if (j) gbx.lineTo(sx, sy); else gbx.moveTo(sx, sy); }
      gbx.closePath();
    });
    gbx.fill('nonzero');
    ctx.save(); ctx.globalAlpha = alpha * (pass ? L.ga * 0.9 : L.ga * 0.5); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(gb, 0, GY - 1 / k * 1 - 0.5, w / k, h / k); ctx.restore();
  }
}
function ciz(t) {
  var L = LIGHT, i, st, p;
  gor(ANA); sprites();
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, Hh);
  var dyT = 0;
  for (i = thuds.length - 1; i >= 0; i--) { var q = t - thuds[i][0]; if (q > 520) thuds.splice(i, 1); else if (q >= 0) dyT -= thuds[i][1] * Math.exp(-q / 85) * Math.cos(q / 34); }
  var mk = mix;
  function ust(a) { return (a.tw || a === key && keyMode !== 'pile' && keyMode !== 'locked') ? 1 : 0; }
  var order = stones.slice().sort(function (a, b) { return ust(a) - ust(b) || (a.placed ? 0 : a.y) - (b.placed ? 0 : b.y) || a.k - b.k; });
  var pts = order.map(function (s) { return world(s, (s.placed ? dyT : 0) + (s === key && keyMode === 'pile' ? lift : 0)); });

  /* su: kemer kurulunca altından geçer; yüzeyinde kemerin aksi */
  if (built > 0.01 && mk > 0.5 && !CETVEL) {
    var x0 = X(-108), x1 = X(108), wy = GY + 1, wh = Hh - GY;
    var yay = wh * 0.9; ctx.save(); ctx.beginPath(); ctx.moveTo(x0, wy); ctx.lineTo(x1, wy); ctx.lineTo(x1 + yay, Hh); ctx.lineTo(x0 - yay, Hh); ctx.closePath(); ctx.clip();
    var wg = ctx.createLinearGradient(0, wy, 0, Hh); wg.addColorStop(0, 'rgba(' + L.su + ',' + (0.26 * built) + ')'); wg.addColorStop(1, 'rgba(' + L.su + ',' + (0.08 * built) + ')');
    ctx.fillStyle = wg; ctx.fillRect(x0 - yay, wy, x1 - x0 + 2 * yay, wh);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, wy, x1 - x0, wh); ctx.clip(); ctx.translate(0, GY); ctx.scale(1, -0.36); ctx.translate(0, -GY); ctx.globalAlpha = 0.42 * built;
    for (i = 0; i < order.length; i++) tasCiz(order[i], pts[i], L, true);
    ctx.restore();
    ctx.strokeStyle = L.kagit; ctx.lineCap = 'round';
    [[4, -96, 60, 1.4], [9, -30, 98, 1.1], [15, -84, 10, 1.6], [15, 34, 80, 1.2], [22, -52, 66, 1.3], [30, -90, -24, 1.5], [30, 6, 88, 1.1], [38, -60, 40, 1.3]].forEach(function (w) {
      ctx.globalAlpha = built * (L.gece ? 0.55 : 0.8); ctx.lineWidth = w[3] * S; ctx.beginPath();
      for (var x = w[1]; x <= w[2]; x += 6) { var yy = GY + (w[0] + Math.sin(x * 0.16 + w[0]) * 0.7) * S; if (x === w[1]) ctx.moveTo(X(x), yy); else ctx.lineTo(X(x), yy); }
      ctx.stroke();
    });
    ctx.restore();
  }
  /* zemin: kemer kurulunca iki yaka, arada su */
  ctx.lineCap = 'butt'; ctx.strokeStyle = CETVEL ? 'rgba(0,0,0,0)' : L.zemin; ctx.lineWidth = Math.max(1, 1.1 * S);
  ctx.beginPath(); ctx.moveTo(0, GY); ctx.lineTo(X(-108 * built) - (built > 0.99 ? 0 : 0), GY); ctx.moveTo(X(108 * built), GY); ctx.lineTo(W, GY); ctx.stroke();
  if (built < 0.99) { ctx.save(); ctx.globalAlpha = 1 - built; ctx.beginPath(); ctx.moveTo(X(-108), GY); ctx.lineTo(X(108), GY); ctx.stroke(); ctx.restore(); }
  /* kalıp */
  if (centerA > 0.01) {
    var drop = (1 - centerA) * (durum === 'kopru' ? 14 : 0), rr = RI - 2.5;
    ctx.save(); ctx.globalAlpha = centerA * 0.8; ctx.strokeStyle = L.ince; ctx.lineWidth = Math.max(1, 1 * S); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(X(0), Y(-drop), rr * S, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke();
    ctx.beginPath(); ctx.arc(X(0), Y(-drop), (rr - 7) * S, Math.PI * 1.03, Math.PI * 1.97); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(X(-rr + 1), Y(8 - drop)); ctx.lineTo(X(rr - 1), Y(8 - drop));
    ctx.moveTo(X(0), Y(8 - drop)); ctx.lineTo(X(0), Y(rr - 7 - drop));
    ctx.moveTo(X(0), Y(8 - drop)); ctx.lineTo(X(-(rr - 7) * 0.707), Y((rr - 7) * 0.707 - drop));
    ctx.moveTo(X(0), Y(8 - drop)); ctx.lineTo(X((rr - 7) * 0.707), Y((rr - 7) * 0.707 - drop));
    ctx.stroke(); ctx.restore();
  }
  if (mk < 1) {         // sakin geçiş: eski düzen solarken yenisi belirir
    var sv = stones.map(function (s) { var e = mixRev ? s.slot : s.pile; return { k: s.k, a: e[2], x: e[0], y: e[1], loc: s.loc, spr: s.spr, pts: [] }; });
    var pp = sv.map(function (s) { return world(s, 0); });
    golgeCiz(pp, 1 - mk, L); ctx.save(); ctx.globalAlpha = 1 - mk; sv.forEach(function (s, j) { tasCiz(s, pp[j], L); }); ctx.restore();
  }
  golgeCiz(pts, mk, L);
  ctx.save(); ctx.globalAlpha = mk;
  for (i = 0; i < order.length; i++) tasCiz(order[i], pts[i], L);
  ctx.restore();
  if (L.gece) {
    var kx = X(key.x), ky = Y(key.y + (keyMode === 'pile' ? lift : 0)), gl = ctx.createRadialGradient(kx, ky, 4 * S, kx, ky, 96 * S);
    gl.addColorStop(0, 'rgba(255,170,90,.34)'); gl.addColorStop(0.4, 'rgba(239,155,80,.12)'); gl.addColorStop(1, 'rgba(239,155,80,0)');
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = gl; ctx.fillRect(kx - 100 * S, ky - 100 * S, 200 * S, 200 * S); ctx.restore();
  }
  matCiz(t, L);
  var fd = ctx.createLinearGradient(0, GY + 20 * S, 0, Hh); fd.addColorStop(0, 'rgba(0,0,0,0)'); fd.addColorStop(1, 'rgba(0,0,0,1)');
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = fd; ctx.fillRect(0, GY + 20 * S, W, Hh - GY - 20 * S); ctx.restore();
  var bx = X(key.x) - cvLeft, by = Y(key.y);
  if (bx !== tasBtn._x || by !== tasBtn._y) { tasBtn._x = bx; tasBtn._y = by; tasBtn.style.transform = 'translate(' + bx.toFixed(1) + 'px,' + by.toFixed(1) + 'px)'; }
}
/* ---------- Aynı taşlar, başka düzenler: sayfanın altındaki küçük tuvaller ---------- */
function yan() {
  var L = LIGHT; sprites();
  [].forEach.call(doc.querySelectorAll('canvas[data-duzen]'), function (c) {
    var r = c.getBoundingClientRect(); if (!r.width) return;
    var v = { cv: c, ctx: c.getContext('2d'), dpr: Math.min(window.devicePixelRatio || 1, 2), W: r.width, H: r.height }, set = [], d = c.getAttribute('data-duzen'), i;
    c.width = Math.round(v.W * v.dpr); c.height = Math.round(v.H * v.dpr);
    if (d === 'yol') {            // kemer açılıp yere serilir: dokuz taş, sırası bozulmadan, bir yol
      v.S = Math.min(v.W / (9 * 47.9 + 10), 1.7); v.CX = v.W / 2; v.GY = v.H - 14 * v.S;
      stones.forEach(function (s) { var i = SLOTOF[s.k]; set.push({ k: s.k, x: (i - 4) * 47.9, y: 30, a: i % 2 ? Math.PI : 0, loc: s.loc, spr: s.spr, pts: [] }); });
    } else {                      // basamak: tek taş, düz yüzü üstte, üstüne basılır
      var k = +c.getAttribute('data-tas'), s = stones[k], sag = c.getAttribute('data-yuz') !== 'sol', e0 = s.loc[sag ? SEG : 2 * SEG + 1], e1 = s.loc[sag ? SEG + 1 : 0], lo = 1e9;
      var a = -Math.atan2(e1[1] - e0[1], e1[0] - e0[0]); if (Math.sin(a) * e0[0] + Math.cos(a) * e0[1] > 0) a += Math.PI;   // bir derz yüzü yere tam otursun
      s.loc.forEach(function (l) { lo = Math.min(lo, Math.sin(a) * l[0] + Math.cos(a) * l[1]); });
      v.S = Math.min(v.W / 78, v.H / 74); v.CX = v.W * 0.46; v.GY = v.H - 13 * v.S;
      set.push({ k: k, x: 0, y: -lo, a: a, loc: s.loc, spr: s.spr, pts: [] });
    }
    gor(v); ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, Hh);
    var pts = set.map(function (s) { return world(s, 0); });
    if (d === 'yol') { ctx.save(); ctx.translate(1.5 * S * L.sx + 0.5, 2.2 * S); ctx.globalAlpha = L.ga; ctx.fillStyle = 'rgb(' + L.golge + ')'; pts.forEach(function (p) { yol(p); ctx.fill(); }); ctx.restore(); }
    else golgeCiz(pts, 1, L);
    set.forEach(function (s, j) { tasCiz(s, pts[j], L); });
  });
  gor(ANA);
}
/* gizli matematik: derzler tek merkeze bakar, dokuz açı 180° eder, yük taştan taşa yere iner */
var MAT_SURE = 7200;
function matCiz(t, L) {
  var q = t - mathAt; if (q < 0 || q > MAT_SURE) return;
  var out = clamp((MAT_SURE - q) / 700, 0, 1), i, f, u;
  if (mathStatic) q = Math.min(q, MAT_SURE - 1) + 3000;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  /* derz çizgileri */
  ctx.strokeStyle = L.ince; ctx.lineWidth = Math.max(0.8, 0.8 * S);
  for (i = 0; i <= N; i++) {
    u = easeOut(clamp((q - Math.abs(i - 4.5) * 55) / 520, 0, 1)); if (u <= 0) continue;
    f = (180 - 20 * i) * Math.PI / 180; ctx.globalAlpha = out * (mathStatic ? clamp((t - mathAt) / 300, 0, 1) : 1) * 0.9;
    var r1 = RI - 5, r0 = r1 - (r1 - 3) * u;
    ctx.beginPath(); ctx.moveTo(X(r1 * Math.cos(f)), Y(r1 * Math.sin(f))); ctx.lineTo(X(r0 * Math.cos(f)), Y(r0 * Math.sin(f))); ctx.stroke();
  }
  var base = out * (mathStatic ? clamp((t - mathAt) / 300, 0, 1) : 1);
  /* açıölçer */
  u = easeOut(clamp((q - 420) / 600, 0, 1));
  if (u > 0) {
    ctx.globalAlpha = base; ctx.strokeStyle = L.cizgi; ctx.lineWidth = Math.max(1, 1 * S);
    ctx.beginPath(); ctx.arc(X(0), Y(0), 30 * S, -Math.PI / 2 - u * Math.PI / 2, -Math.PI / 2 + u * Math.PI / 2); ctx.stroke();
    ctx.fillStyle = L.cizgi; ctx.beginPath(); ctx.arc(X(0), Y(0), 2.2 * S, 0, 7); ctx.fill();
    ctx.globalAlpha = base * clamp((q - 760) / 300, 0, 1);
    ctx.font = '400 ' + Math.max(11, 10.5 * S).toFixed(1) + 'px "IBM Plex Mono",ui-monospace,monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = L.kagit; ctx.fillRect(X(0) - 13 * S, Y(49) - 8 * S, 26 * S, 16 * S);
    ctx.fillStyle = L.cizgi; ctx.fillText('20°', X(0), Y(49));
  }
  /* itki çizgisi */
  u = ease3(clamp((q - 700) / 1300, 0, 1));
  if (u > 0) {
    var P = THRUST.pts, seg = P.length - 1, upto = u * seg, sgn, j;
    ctx.globalAlpha = base; ctx.strokeStyle = L.pas; ctx.lineWidth = Math.max(1.6, 1.9 * S);
    for (sgn = -1; sgn <= 1; sgn += 2) {
      ctx.beginPath(); ctx.moveTo(X(0), Y(P[0][1]));
      var lx = 0, ly = P[0][1], px = 0, py = P[0][1];
      for (j = 1; j <= seg; j++) {
        var k = clamp(upto - (j - 1), 0, 1); if (k <= 0) break;
        px = lx; py = ly; lx = sgn * (P[j - 1][0] + (P[j][0] - P[j - 1][0]) * k); ly = P[j - 1][1] + (P[j][1] - P[j - 1][1]) * k;
        ctx.lineTo(X(lx), Y(ly));
      }
      ctx.stroke();
      if (u > 0.04) {       // ok ucu: yükün gittiği yön
        var ang = Math.atan2(-(ly - py), lx - px), hx = X(lx), hy = Y(ly), al = 6.5 * S;
        ctx.beginPath(); ctx.moveTo(hx - al * Math.cos(ang - 0.5), hy - al * Math.sin(ang - 0.5)); ctx.lineTo(hx, hy); ctx.lineTo(hx - al * Math.cos(ang + 0.5), hy - al * Math.sin(ang + 0.5)); ctx.stroke();
      }
    }
    ctx.fillStyle = L.pas;
    for (j = 1; j < seg; j++) if (upto >= j) for (sgn = -1; sgn <= 1; sgn += 2) { ctx.beginPath(); ctx.arc(X(sgn * P[j][0]), Y(P[j][1]), 2.1 * S, 0, 7); ctx.fill(); }
  }
  ctx.restore();
}

/* ---------- Döngü: yalnız bir şey hareket ederken çalışır ---------- */
function kare(t) {
  raf = 0;
  var dt = Math.min(48, t - last || 16); last = t;
  var busy = false, i;
  for (i = 0; i < N; i++) if (adim(stones[i], t)) busy = true;
  if (durum === 'kuruluyor' && sekizHazir && keyMode === 'hand' && grab) {   // elde: yuvaya yaklaşınca kendi oturur
    var dx = key.x - key.slot[0], dy = key.y - key.slot[1]; if (dx * dx + dy * dy < 30 * 30) { birak(); oturt(); }
  }
  var cT = (durum === 'kuruluyor') ? 1 : 0, bT = durum === 'kopru' ? 1 : 0;
  centerA += (cT - centerA) * Math.min(1, dt / (cT ? 160 : 260)); if (Math.abs(cT - centerA) > 0.01) busy = true; else centerA = cT;
  built += (bT - built) * Math.min(1, dt / 420); if (Math.abs(bT - built) > 0.01) busy = true; else built = bT;
  lift += (liftT - lift) * Math.min(1, dt / 70); if (Math.abs(liftT - lift) > 0.05) busy = true; else lift = liftT;
  if (mix < 1) { mix = clamp((t - mixAt) / 360, 0, 1); busy = true; if (mix >= 1) mixRev = false; }
  if (thuds.length || t - mathAt < MAT_SURE + 50 || durum === 'kuruluyor' || durum === 'donuyor') busy = true;
  ciz(t);
  if (busy) kos();
}
function kos() { if (!raf) raf = requestAnimationFrame(kare); }

/* ---------- El: dokun ya da sürükle ---------- */
function birim(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left - CX) / S, (GY - (e.clientY - r.top)) / S]; }
function birak() { if (grab) { try { tasBtn.releasePointerCapture(grab.id); } catch (e) {} grab = null; } }
tasBtn.addEventListener('pointerdown', function (e) {
  if (e.button || durum === 'kopru' || durum === 'donuyor' || keyMode === 'seat' || RM.matches) return;
  var p = birim(e); grab = { id: e.pointerId, ox: key.x - p[0], oy: key.y - p[1], x0: e.clientX, y0: e.clientY }; moved = false;
  try { tasBtn.setPointerCapture(e.pointerId); } catch (er) {}
});
tasBtn.addEventListener('pointermove', function (e) {
  if (!grab || e.pointerId !== grab.id) return;
  if (!moved) {
    if (Math.abs(e.clientX - grab.x0) + Math.abs(e.clientY - grab.y0) < 7) return;
    moved = true; key.tw = null; keyMode = 'hand'; released = false;
    if (durum === 'yigin') kur(true);
  }
  var p = birim(e), tx = clamp(p[0] + grab.ox, -(CX / S) + 30, (W - CX) / S - 30), ty = clamp(p[1] + grab.oy, 26, (GY / S) - 26);
  key.x = tx; key.y = ty; key.a += (0 - key.a) * 0.18;
  kos(); e.preventDefault();
});
function elBitti(e) {
  if (!grab || e.pointerId !== grab.id) return;
  birak();
  if (moved && durum === 'kuruluyor') { released = true; if (sekizHazir) oturt(); else { keyMode = 'lift'; tween(key, HOVER, { t0: now(), dur: 420, kind: 'git', done: function () { keyMode = 'hover'; if (sekizHazir) oturt(); } }); kos(); } }
}
tasBtn.addEventListener('pointerup', elBitti); tasBtn.addEventListener('pointercancel', elBitti);
tasBtn.addEventListener('click', function (e) {
  e.stopPropagation();
  if (moved) { moved = false; return; }
  if (durum === 'yigin') kur(false);
  else if (durum === 'kopru') { mathAt = now(); mathStatic = RM.matches; matYaz(); kos(); }
});
yer.addEventListener('click', function () { if (durum === 'yigin') kur(false); });
bastanBtn.addEventListener('click', bastan);
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  tasBtn.addEventListener('pointerenter', function () { if (durum === 'yigin' && !RM.matches) { liftT = 5; kos(); } });
  tasBtn.addEventListener('pointerleave', function () { liftT = 0; kos(); });
}
tasBtn.addEventListener('focus', function () { if (durum === 'yigin' && !RM.matches && tasBtn.matches(':focus-visible')) { liftT = 5; kos(); } });
tasBtn.addEventListener('blur', function () { liftT = 0; kos(); });

/* ---------- Başlangıç ---------- */
isik();
(function () {
  var kayit = null; try { kayit = JSON.parse(localStorage.getItem('tb-kopru')); } catch (e) {}
  if (kayit && kayit.t) {
    stones.forEach(function (st) { st.x = st.slot[0]; st.y = st.slot[1]; st.a = st.slot[2]; st.placed = true; });
    keyMode = 'locked'; durum = 'kopru'; built = 1; yer.setAttribute('data-durum', durum); tasBtn.textContent = S_.goster;
    sozEl.textContent = S_.duruyor; olcuEl.textContent = ''; bastanBtn.hidden = false;
  }
})();
olc();
var rz = 0; function yeniden() { cancelAnimationFrame(rz); rz = requestAnimationFrame(olc); }
window.addEventListener('resize', yeniden);
if (window.ResizeObserver) new ResizeObserver(yeniden).observe(yer);
if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(olc);
/* ışık dakikada bir yeniden hesaplanır; kendi başına başka hiçbir şey kıpırdamaz */
(function sonraki() { setTimeout(function () { isik(); ciz(now()); yan(); sonraki(); }, 60000 - Date.now() % 60000 + 80); })();
doc.addEventListener('visibilitychange', function () { if (!doc.hidden) { isik(); ciz(now()); yan(); } });
window.__kopru = { thrust: THRUST, stones: stones, durum: function () { return durum; }, kur: function () { kur(false); }, isik: function () { isik(); ciz(now()); }, olcu: function () { var r = cv.getBoundingClientRect(); return { cx: r.left + CX, gy: r.top + GY, s: S }; } };
if (durum === 'kopru') olay('duruyor');
})();
