import { sky, vignette, glow, cam, figure, text, endline, mark, line, seg, ease, out, lerp, mix, rng, clamp, walk, swing, ground, box, dot, AMBER, INK } from '../engine/lib.js';
const N = 12, H = i => 40 * 1.32 ** i, X = []; { let x = 0; for (let i = 0; i < N; i++) { X.push(x); x += H(i) * .62; } }
const T = i => 1.5 + i * .5;
export default { title: 'Start embarrassingly small 👆', caption: 'The first push never looks like much.\n\nWhat is your smallest domino today?', tags: ['juststart', 'momentum', 'mindset', 'stickman', 'animation'],
  dur: 11, seed: 31, drop: 3, hits: [...X.map((_, i) => [T(i) + .42, i > 6 ? 'thud' : 'tick']), [7.7, 'thud'], [8, 'chime']],
  draw(c, t) { const k = ease(seg(t, 1.6, 7)), w = ease(seg(t, 7.1, 8.2)); sky(c, mix('#1d3a4a', '#3f6f86', w), mix('#4d6f78', '#ffc27a', w), 21, t);
    cam(c, lerp(-40, 1030, k), lerp(-170, -470, k), 1.35 * (.37 / 1.35) ** k, () => { glow(c, X[11] + 900, -500, 1500, '#ffdf9a', .15 + .85 * w); ground(c, '#10202a');
      for (let i = N - 1; i >= 0; i--) { const h = H(i), th = h * .17, f = seg(t, T(i), T(i) + .55), a = (i === N - 1 ? Math.PI / 2 : 1.02) * f * f; c.save(); c.translate(X[i] + th, 0); c.rotate(a); box(c, -th, -h, th, h, th * .25, mix(AMBER, '#e4573d', i / N)); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-th * .8, -h * .93, th * .14, h * .86); c.restore(); }
      const p = seg(t, 1, 1.5) * (1 - seg(t, 1.6, 2.2)); figure(c, { x: -125, t, lean: .1 + .55 * p, hip: lerp(132, 90, p), look: [.5, t > 4 ? -.5 : .7], eyes: t > 7.4 ? 'happy' : 'open', wind: .5 + w * .6, hands: [[-20, 98], [lerp(30, 66, p), lerp(98, 92, p)]] }); });
    vignette(c); text(c, 'HE STARTED WITH THIS ONE', 330, { size: 58, a: 1 - seg(t, 3, 3.4) }); endline(c, t, 8, 'START SO SMALL', "IT'S ALMOST FUNNY."); mark(c); } };
