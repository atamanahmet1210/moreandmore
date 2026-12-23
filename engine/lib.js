import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { fileURLToPath } from 'node:url';
const f = w => fileURLToPath(new URL(`../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-${w}-normal.woff2`, import.meta.url));
if (!GlobalFonts.registerFromPath(f(700), 'SG')) throw new Error('font yüklenemedi');
export const W = 1080, H = 1920, FPS = 30, AMBER = '#ffb02e', INK = '#0d0f16';
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = k => { k = clamp(k); return k * k * (3 - 2 * k); };
export const out = k => 1 - (1 - clamp(k)) ** 3;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
export const canvas = () => createCanvas(W, H);

export function sky(c, top, bot, seed = 1, t = 0) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = rng(seed); c.fillStyle = '#fff';
  for (let i = 0; i < 46; i++) { const x = r() * W, y = r() * H, v = 8 + r() * 26, s = 1 + r() * 2.4; c.globalAlpha = .1 + r() * .25; c.beginPath(); c.arc((x + Math.sin(t * .6 + i) * 14), (y - t * v + H * 3) % H, s, 0, 7); c.fill(); }
  c.globalAlpha = 1;
}
export function vignette(c) { const g = c.createRadialGradient(W / 2, H * .52, H * .3, W / 2, H * .52, H * .72); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = g; c.fillRect(0, 0, W, H); const q = c.createLinearGradient(0, 120, 0, 760); q.addColorStop(0, 'rgba(8,10,22,.5)'); q.addColorStop(.5, 'rgba(8,10,22,.42)'); q.addColorStop(1, 'rgba(8,10,22,0)'); c.fillStyle = q; c.fillRect(0, 0, W, 760); }
export function glow(c, x, y, r, col, a = 1) { const g = c.createRadialGradient(x, y, 0, x, y, r); for (let i = 0; i <= 8; i++) { const k = i / 8; g.addColorStop(k, col + Math.round(255 * (1 - k) ** 2.4).toString(16).padStart(2, '0')); } c.save(); c.globalAlpha *= a; c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
// dünya koordinatı: zemin y=0, yukarısı negatif
export function cam(c, x, y, z, fn) { c.save(); c.translate(W / 2, 1200); c.scale(z, z); c.translate(-x, -y); fn(); c.restore(); }
export function line(c, pts, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); }
function ik(a, b, l1, l2, dir) { let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1e-3; const m = (l1 + l2) * .999; if (d > m) { b = [a[0] + dx / d * m, a[1] + dy / d * m]; d = m; } const k = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); const an = Math.atan2(b[1] - a[1], b[0] - a[0]) + dir * k; return [a, [a[0] + Math.cos(an) * l1, a[1] + Math.sin(an) * l1], b]; }
export const STRIDE = 46;
export function walk(dist) { const ph = dist / (2 * STRIDE / .6); return [0, .5].map(o => { const p = (((ph + o) % 1) + 1) % 1; return p < .6 ? [lerp(STRIDE, -STRIDE, p / .6), 0] : [lerp(-STRIDE, STRIDE, ease((p - .6) / .4)), -Math.sin((p - .6) / .4 * Math.PI) * 30]; }); }
export const swing = d => { const a = Math.sin(d / (2 * STRIDE / .6) * 2 * Math.PI); return [[a * 48, 98], [-a * 48, 98]]; };
// hands: omuza göre [x,y]; feet: x ve zemine göre [x,y]
export function figure(c, o) {
  const { x = 0, y = 0, s = 1, face = 1, lean = 0, hip = 132, t = 0, scarf = AMBER, wind = 1, eyes = 'open', look = [0, 0], ink = INK } = o;
  const feet = o.feet || [[-20, 0], [20, 0]], hands = o.hands || [[-16, 106], [18, 106]];
  c.save(); c.translate(x, y); c.scale(s * face, s);
  const hp = [0, -hip - 13], sh = [hp[0] + Math.sin(lean) * 104, hp[1] - Math.cos(lean) * 104], hd = [sh[0] + Math.sin(lean * 1.2 + look[0] * .25) * 58, sh[1] - Math.cos(lean) * 56 ];
  line(c, ik(sh, [sh[0] + hands[0][0], sh[1] + hands[0][1]], 56, 56, 1), 21, ink);
  const hR = ik(sh, [sh[0] + hands[1][0], sh[1] + hands[1][1]], 56, 56, 1), raised = hands[1][1] < -40; if (raised) line(c, hR, 21, ink);
  for (const ft of feet) line(c, ik(hp, [ft[0], ft[1] - 13], 68, 68, -1), 26, ink);
  line(c, [hp, sh], 36, ink);
  // atkı kuyruğu
  c.fillStyle = scarf; c.beginPath(); const n = 9, up = [], dn = [];
  for (let i = 0; i <= n; i++) { const k = i / n, px = sh[0] - 8 - k * 108 * wind, py = sh[1] - 10 + k * (1 - wind * .72) * 90 + Math.sin(t * 7 - k * 5) * 15 * k; up.push([px, py - 11 - k * 3]); dn.unshift([px, py + 11 + k * 3]); }
  [...up, ...dn].forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); if (scarf !== 'none') c.fill();
  c.fillStyle = ink; c.beginPath(); c.arc(hd[0], hd[1], 46, 0, 7); c.fill();
  if (scarf !== 'none') line(c, [[sh[0] - 19, sh[1] - 9], [sh[0] + 19, sh[1] - 7]], 27, scarf);
  const ex = hd[0] + 15 + look[0] * 9, ey = hd[1] - 2 + look[1] * 13, blink = (t % 3.1) < .11;
  c.fillStyle = c.strokeStyle = '#fff';
  if (eyes !== 'none') for (const d of [-13, 13]) {
    if (eyes === 'happy') { c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(ex + d, ey + 4, 7, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    else { c.beginPath(); c.ellipse(ex + d, ey, 6.5, blink || eyes === 'closed' ? 1.5 : 10, 0, 0, 7); c.fill(); if (eyes === 'sad') { c.fillStyle = ink; c.save(); c.translate(ex + d, ey - 9); c.rotate(d < 0 ? -.4 : .4); c.fillRect(-11, -7, 22, 10); c.restore(); c.fillStyle = '#fff'; } }
  }
  if (!raised) line(c, hR, 21, ink);
  c.restore();
}
export function text(c, s, y, { size = 60, a = 1, x = W / 2, col = '#fff', type = 1, sp = 1 } = {}) {
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = `700 ${size}px SG`; c.letterSpacing = sp + 'px'; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillStyle = col; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 18;
  c.fillText(s.slice(0, Math.ceil(s.length * type)), x - c.measureText(s).width / 2, y); c.restore();
}
export const endline = (c, t, t0, l1, l2) => { text(c, l1, 330, { size: 70, type: seg(t, t0, t0 + .6) , a: +(t > t0)}); if (l2) text(c, l2, 418, { size: 70, col: AMBER, type: seg(t, t0 + .8, t0 + 1.4), a: +(t > t0 + .8) }); };
export const mark = c => text(c, 'moreandmore', 1720, { size: 26, a: .45, sp: 5 });

export const ground = (c, col, y = 0) => { c.fillStyle = col; c.fillRect(-9000, y, 18000, 9000); };
export const box = (c, x, y, w, h, r, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
export const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
