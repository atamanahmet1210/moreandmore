// Sahne kitaplığı: ortak kurulum, duruşlar ve nesneler
export * from './lib.js';
import { sky, vignette, glow, cam, figure, text, mark, line, seg, ease, out, lerp, mix, rng, clamp, walk, swing, ground, box, dot, AMBER, INK, W } from './lib.js';
export const GREY = '#8d93a6', PI = Math.PI, sin = Math.sin, cos = Math.cos;
export const E = (t, a, b) => ease(seg(t, a, b)), kf = (t, ...p) => { let v = p[0][1]; for (let i = 1; i < p.length; i++) if (t > p[i - 1][0]) v = lerp(p[i - 1][1], p[i][1], ease(seg(t, p[i - 1][0], p[i][0]))); return v; }; // kf(t,[0,a],[2,b],...)
const fit = (c, s, max, w = 960) => { c.font = `700 100px SG`; return Math.min(max, w / (c.measureText(s).width + s.length) * 100); };
// S: başlık bilgisi + sky:[üst1,alt1,üst2,alt2], w:[a,b] gün dönüşü, cam:(t,w)=>[x,y,z], labels:[[yazı|fn, başla, bit, boyut, renk, x, y]], end:[t, l1, l2]
export const S = o => ({ dur: 11, ...o, tags: [...o.tags, 'stickman', 'animation'], hits: [...(o.hits || []), [o.end[0], 'chime'], [o.end[0] + .8, 'tick']], draw(c, t) {
  const w = E(t, ...o.w), k = o.sky; sky(c, mix(k[0], k[2], w), mix(k[1], k[3], w), o.seed, t); cam(c, ...o.cam(t, w), () => o.world(c, t, w)); vignette(c);
  for (const [s, a, b, size = 62, col = '#fff', x = W / 2, y = 330] of o.labels || []) { const q = typeof s === 'function' ? s(t) : s; if (t >= a && t < b) text(c, q, y, { size: fit(c, q, size, x === W / 2 ? 960 : 460), x, col, a: Math.min(1, (a ? (t - a) / .3 : 1), (b - t) / .3) }); }
  const [t0, l1, l2] = o.end, z = Math.min(fit(c, l1, 84), fit(c, l2, 84)); text(c, l1, 330, { size: z, type: seg(t, t0, t0 + .6), a: +(t > t0) }); text(c, l2, 418, { size: z, col: AMBER, type: seg(t, t0 + .8, t0 + 1.4), a: +(t > t0 + .8) }); mark(c); } });
export const P = {
  sad: { hip: 22, lean: .3, wind: .15, eyes: 'sad', look: [0, .8], feet: [[78, 0], [100, 0]], hands: [[50, 80], [62, 74]] },
  sit: { hip: 26, lean: -.16, wind: .5, eyes: 'happy', feet: [[82, 0], [104, 0]], hands: [[42, 78], [54, 76]] },
  slump: { hip: 124, lean: .28, wind: .2, eyes: 'sad', look: [.1, .8], hands: [[6, 104], [30, 102]] },
  walk: (d, o) => ({ feet: walk(d), hands: swing(d), lean: .1, wind: .7, ...o }),
  run: (d, o) => ({ feet: walk(d), hands: [[sin(d / 25) * 50 + 20, 60], [-sin(d / 25) * 50 + 20, 60]], lean: .38, hip: 118, wind: 1.2, ...o }),
  push: (t, o) => ({ lean: .58, hip: 108, wind: .4, hands: [[64, 26 + sin(t * 7) * 3], [72, 38 + sin(t * 7) * 3]], feet: [[-60, 0], [-10, 0]], ...o }),
  cheer: t => ({ eyes: 'happy', wind: 1, look: [.2, -.4], hands: [[-74, -80 + sin(t * 7) * 6], [74, -80 - sin(t * 7) * 6]] }),
  climb: p => ({ wind: .5, look: [.3, -.8], hands: [[62, -58 - 26 * sin(p)], [66, -58 + 26 * sin(p)]], feet: [[14, -28 - 28 * sin(p)], [26, -28 + 28 * sin(p)]] }),
};
export const man = (c, x, y, t, ...p) => figure(c, Object.assign({ x, y, t }, ...p));
export const hill = (c, col, x0, x1, f, step = 24) => { c.fillStyle = col; c.beginPath(); c.moveTo(x0, 9000); for (let x = x0; x <= x1; x += step) c.lineTo(x, f(x)); c.lineTo(x1, f(x1)); c.lineTo(x1, 9000); c.fill(); };
export const poly = (c, pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.fill(); };
export const cloud = (c, x, y, s, col) => { c.fillStyle = col; c.beginPath(); for (const [a, b, r] of [[-70, 8, 40], [-24, -16, 54], [36, -10, 46], [80, 12, 32]]) { c.moveTo(x + a * s + r * s, y + b * s); c.arc(x + a * s, y + b * s, r * s, 0, 7); } c.fill(); };
export const stars = (c, seed, x, y, w, h, n, t, a = 1) => { const r = rng(seed); for (let i = 0; i < n; i++) dot(c, x + r() * w, y + r() * h, 1.5 + r() * 3, `rgba(255,255,255,${a * (.35 + .5 * Math.abs(sin(t * (1 + r()) + i)))})`); };
export const water = (c, y, col, t, x0 = -4000, x1 = 4000, amp = 8) => hill(c, col, x0, x1, x => y + sin(x * .018 + t * 2) * amp + sin(x * .007 - t) * amp, 20);
export const flame = (c, x, y, s, t) => { if (s <= 0) return; glow(c, x, y - 40 * s, 260 * s, '#ffb050', .8); for (const [k, col] of [[1, '#ff7a2f'], [.68, AMBER], [.36, '#fff3c4']]) { c.fillStyle = col; c.beginPath(); const h = 120 * s * k * (1 + .09 * sin(t * 13 + k * 5)), q = 34 * s * k; c.moveTo(x - q, y - q * .5); c.quadraticCurveTo(x - q, y - h * .5, x + sin(t * 9) * 8 * s, y - h); c.quadraticCurveTo(x + q, y - h * .5, x + q, y - q * .5); c.arc(x, y - q * .5, q, 0, PI); c.fill(); } };
export const word = (c, s, x, y, size, col = '#fff', rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `700 ${size}px SG`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, 0, size * .06); c.restore(); };
export const flag = (c, x, y, t, h = 170, col = AMBER) => { line(c, [[x, y], [x, y - h]], 8, INK); poly(c, [[x, y - h], [x + 92, y - h + 26 + sin(t * 5) * 6], [x, y - h + 56]], col); };
export const birds = (c, x, y, t, n = 5, col = INK) => { for (let i = 0; i < n; i++) { const a = x + i * 58 + t * 40, b = y + (i * 37 % 60), f = sin(t * 8 + i) * 12; line(c, [[a - 18, b - f], [a, b], [a + 18, b - f]], 4, col); } };
