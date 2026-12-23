import * as K from '../engine/kit.js';
const { S, P, E, kf, man, hill, poly, cloud, stars, water, flame, word, flag, birds, glow, line, box, dot, ground, seg, ease, out, lerp, mix, clamp, rng, sin, cos, PI, AMBER, GREY, INK } = K;
const h = x => -.62 * x - 60 * sin(x * .009) - 26 * sin(x * .021);
export default S({ title: 'Look back once 🏔️', caption: 'You keep measuring the distance left. Measure the distance done.\n\nWhere were you a year ago?', tags: ['progress', 'gratitude', 'mindset'], seed: 219, drop: 6, hits: [[2.6, 'tick'], [5.9, 'thud']],
  sky: ['#2a3a5c', '#7488a6', '#6a5a9c', '#ffb682'], w: [5.8, 8], end: [8.2, 'STILL SO FAR TO GO?', 'LOOK HOW FAR YOU CAME.'], labels: [['STILL SO FAR.', 0, 5.2]],
  cam: t => { const x = 1500 + E(t, 0, 5.4) * 420, z = E(t, 5.9, 8); return [lerp(x + 30, 1050, z), lerp(h(x) - 160, h(1050) - 130, z), lerp(1.15, .34, z)]; },
  world(c, t, w) { glow(c, -300, -900, 2400, '#ffcf92', w); hill(c, mix('#4a5a78', '#8a6a90', w), -3000, 6000, x => h(x * .6 + 600) + 200 - 200 * sin(x * .002)); hill(c, mix('#1b2338', '#241c3a', w), -3000, 6000, h, 16);
    const z = E(t, 5.9, 8); c.globalAlpha = z; for (let i = 0; i < 46; i++) { const x = 20 + i * 41; dot(c, x, h(x) - 8, 7, AMBER); } c.globalAlpha = 1; box(c, -110, h(-60) - 120, 130, 170, 4, '#0f1424'); poly(c, [[-134, h(-60) - 116], [-45, h(-60) - 200], [44, h(-60) - 116]], '#c0603c'); box(c, -66, h(-60) - 76, 40, 40, 4, '#ffdf9a'); glow(c, -46, h(-60) - 56, 200, '#ffcf80', z);
    const x = 1500 + E(t, 0, 5.4) * 420, mv = t < 5.3; man(c, x, h(x) + 6, t, mv ? P.walk(x * 1.15, { lean: .36, eyes: 'sad', look: [.4, -.7], hip: 118 }) : t < 6.2 ? { eyes: 'sad', look: [.3, -.9] } : { face: -1, eyes: 'happy', look: [.5, .2], wind: 1, ...(t > 8 ? { hands: [[-20, 100], [60, -70]] } : {}) }); } });
