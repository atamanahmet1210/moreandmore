// Yarış düzeni: aynı iş, farklı karakterler. Pencereler alt alta oynar, sonda biri tam ekrana açılır.
// rows:[{name,col,sky:[üst,alt],world(c,t),cam?:t=>[x,y,z]}], count:t=>yazı, hook:'beyaz|sarı', fin:{t,row,l1,l2,sky?,world?,cam?}, ask: alt soru
export * from './kit.js';
import { mix, W, H, seg, ease, out, lerp, clamp, text, mark, AMBER, INK } from './lib.js';
const size = (c, s, max, w = 960) => { c.font = '700 100px SG'; return Math.min(max, w / c.measureText(s).width * 100); };
export const bubble = (c, s, x, y, k = 1, o = {}) => { if (k <= 0) return; const { size: z = 46, bg = '#fff', col = INK, tail = 0 } = o; const p = out(k); c.save(); c.translate(x, y); c.scale(p, p); c.font = `700 ${z}px SG`; const w = c.measureText(s).width + z * .9, h = z * 1.6;
  c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -h, w, h, h * .32); c.fill(); c.beginPath(); c.moveTo(tail - 14, -3); c.lineTo(tail + 14, -3); c.lineTo(tail * 1.4, 20); c.fill(); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, -h / 2 + z * .05); c.restore(); };
export const pop = (t, a, b) => Math.min(seg(t, a, a + .18), 1 - seg(t, b - .15, b)); // balon: a'da çıkar, b'de kapanır
export const Race = o => { const n = o.rows.length, top = 420, bot = 1530, gap = 22, h = (bot - top - gap * (n - 1)) / n, F = o.fin;
  const rect = i => [36, top + i * (h + gap), W - 72, h];
  const panel = (c, t, i, k) => { const r = o.rows[i], a = rect(i), R = [lerp(a[0], 0, k), lerp(a[1], 0, k), lerp(a[2], W, k), lerp(a[3], H, k)], end = k > .5, sk = F.sky && k > 0 ? r.sky.map((q, j) => mix(q, F.sky[j], k)) : r.sky, base = n > 2 ? .6 : .9;
    c.save(); c.beginPath(); c.roundRect(...R, 34 * (1 - k)); c.clip(); const g = c.createLinearGradient(0, R[1], 0, R[1] + R[3]); g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]); c.fillStyle = g; c.fillRect(...R);
    const c0 = (r.cam || (() => [0, 0, 1]))(t), c1 = F.cam && k > 0 ? F.cam(t) : c0, [x, y, z] = c0.map((q, j) => lerp(q, c1[j], k)); c.translate(W / 2, lerp(a[1] + h * .87, 1330, k)); const zz = lerp(base, 1.06, k) * z * (k ? 1 + .06 * seg(t, F.t + .8, o.dur) : 1); c.scale(zz, zz); c.translate(-x, -y); ((end && F.world) || r.world)(c, t); c.restore();
    if (k < 1) { c.save(); c.globalAlpha = 1 - k; c.font = `700 ${n > 2 ? 34 : 40}px SG`; const w = c.measureText(r.name).width + 44, H1 = n > 2 ? 54 : 64; c.fillStyle = r.col; c.beginPath(); c.roundRect(a[0] + 18, a[1] + 18, w, H1, 18); c.fill(); c.fillStyle = INK; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(r.name, a[0] + 40, a[1] + 18 + H1 / 2 + 2); c.restore(); }
    else { const q = c.createLinearGradient(0, 100, 0, 800); q.addColorStop(0, 'rgba(8,10,22,.5)'); q.addColorStop(.6, 'rgba(8,10,22,.35)'); q.addColorStop(1, 'rgba(8,10,22,0)'); c.fillStyle = q; c.fillRect(0, 0, W, 800); } };
  return { drop: 2.2, ...o, cover: 1200, tags: [...o.tags, 'stickman', 'animation'], hits: [[0, 'thud'], ...(o.hits || []), [F.t, 'thud'], [F.t + 1, 'chime'], [F.t + 2, 'tick']], draw(c, t) {
    const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#252a4d'); bg.addColorStop(1, '#12142a'); c.fillStyle = bg; c.fillRect(0, 0, W, H); const k = ease(seg(t, F.t, F.t + .8)); o.rows.forEach((_, i) => { if (i !== F.row) panel(c, t, i, 0); }); panel(c, t, F.row, k);
    const [a, b] = o.hook.split('|'), hk = 1 - seg(t, 2.7, 3), z = Math.min(size(c, a, 104), size(c, b, 104)), q = 1 + .06 * (1 - out(seg(t, 0, .25)));
    text(c, a, 225, { size: z * q, a: hk }); text(c, b, 335, { size: z * q, col: AMBER, a: hk });
    const s = o.count(t), prev = o.count(Math.max(0, t - .12)); text(c, s, 290, { size: 130 * (s !== prev ? 1.08 : 1), a: seg(t, 2.9, 3.2) * (1 - seg(t, F.t, F.t + .3)) });
    const e = Math.min(size(c, F.l1, 96), size(c, F.l2, 96)); text(c, F.l1, 300, { size: e, type: seg(t, F.t + 1, F.t + 1.6), a: +(t > F.t + 1) }); text(c, F.l2, 410, { size: e, col: AMBER, type: seg(t, F.t + 2, F.t + 2.6), a: +(t > F.t + 2) });
    if (o.ask) text(c, o.ask, 1580, { size: size(c, o.ask, 56), a: seg(t, F.t + 3.2, F.t + 3.6) }); mark(c); } }; };
