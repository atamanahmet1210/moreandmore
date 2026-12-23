import * as K from '../engine/kit.js';
const { S, P, E, kf, man, hill, poly, cloud, stars, water, flame, word, flag, birds, glow, line, box, dot, ground, seg, ease, out, lerp, mix, clamp, rng, sin, cos, PI, AMBER, GREY, INK } = K;
const N = 9, PW = 100, T = i => 1.2 + i * .68;
export default S({ title: 'Build it while you cross 🌉', caption: 'Nobody hands you a finished bridge.\n\nWhat is the next plank?', tags: ['courage', 'juststart', 'mindset'], seed: 197, drop: 1.2, hits: Array.from({ length: N }, (_, i) => [T(i) + .3, 'thud']),
  sky: ['#1f2c4e', '#5b5f8e', '#58509a', '#ffb27a'], w: [5, 8], end: [8, 'THERE WAS NO BRIDGE.', 'ONLY PLANKS.'], labels: [['NO WAY ACROSS', 0, 3]],
  cam: t => { const x = E(t, 1.2, 7.6) * 900; return [lerp(x - 20, 440, E(t, 7, 8.4)), -150, lerp(1.15, .74, E(t, 7, 8.4))]; },
  world(c, t, w) { glow(c, 1250, -450, 1100, '#ffd694', w * .9 + .1); for (let i = 0; i < 6; i++) hill(c, `rgba(20,24,52,${.12 + i * .06})`, -1500, 3000, x => 260 + i * 110 + 30 * sin(x * .006 + i * 2 + t * .2)); box(c, -2000, 0, 2000, 3000, 8, '#12162e'); box(c, N * PW, 0, 2500, 3000, 8, '#12162e'); flag(c, 1060, 0, t);
    let n = 0; for (let i = 0; i < N; i++) { const k = seg(t, T(i), T(i) + .3); if (k <= 0) break; if (k >= 1) n = i + 1; const x = i * PW, s = 1 - k; c.save(); c.translate(x + 2, -s * 150); c.rotate(-s * 1.2); box(c, 0, 0, PW - 4, 20, 4, mix('#c98b4a', AMBER, i / N)); c.restore(); if (k >= 1) line(c, [[x, 10], [x + PW, 10]], 3, 'rgba(0,0,0,.3)'); }
    const u = clamp((t - T(0) - .3) / .68, 0, N + .6), b = Math.floor(u), x = Math.min(b * PW + ease(clamp((u - b) * 2.2)) * PW, 1000) - 50, mv = (u - b) < .45 && u > 0 && u < N + .6; const left = N - n; for (let i = 0; i < left; i++) box(c, x - 74, -168 - i * 13, 80, 10, 3, '#c98b4a');
    man(c, x, 0, t, u >= N + .6 ? P.cheer(t) : mv ? P.walk(x) : { lean: .22, look: [.4, .6], hands: [[-30, 40], [70, 60]] }); } });
