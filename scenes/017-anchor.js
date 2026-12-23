import * as K from '../engine/kit.js';
const { S, P, E, kf, man, hill, poly, cloud, stars, water, flame, word, flag, birds, glow, line, box, dot, ground, seg, ease, out, lerp, mix, clamp, rng, sin, cos, PI, AMBER, GREY, INK } = K;
const X = t => t < 6 ? sin(t * 4) * 14 : 170 * (t - 6) + 60 * (t - 6) ** 2;
export default S({ title: 'Row less. Cut the anchor ⚓', caption: 'Sometimes you are not weak. You are tied to something.\n\nWhat is still holding your boat?', tags: ['lettinggo', 'growth', 'mindset'], seed: 153, drop: 6, hits: [[.6, 'tick'], [2.1, 'tick'], [3.7, 'tick'], [5.9, 'thud']],
  sky: ['#223a5c', '#6f86a4', '#4a72a8', '#ffc98c'], w: [6, 8], end: [8, "YOU'RE NOT SLOW.", "YOU'RE ANCHORED."], labels: [['ROWING HARDER EVERY DAY', 0, 2.8]],
  cam: t => [t < 6 ? 20 : X(t) + 60, kf(t, [2.6, -110], [3.6, 480], [4.6, 480], [5.4, -110]), 1.05],
  world(c, t, w) { const x = X(t), b = sin(t * 2) * 6; glow(c, x + 500, -420, 800, '#ffd994', w * .6); for (let i = -2; i < 14; i++) cloud(c, i * 420, -560 - (i % 3) * 60, .9, 'rgba(255,255,255,.14)'); water(c, 26, '#1d4668', t);
    const cut = t > 5.9, cy = cut ? 640 : 640; if (!cut) line(c, [[x - 110, b], [-60 + sin(t) * 5, 330], [-30, cy]], 8, '#c9a876'); else line(c, [[-60, 200 + (t - 6) * 160], [-45, 420 + (t - 6) * 90], [-30, cy]], 8, '#c9a876');
    line(c, [[-30, cy], [-30, cy + 120]], 24, '#081420'); c.strokeStyle = '#081420'; c.lineWidth = 24; c.beginPath(); c.arc(-30, cy + 56, 76, .15, PI - .15); c.stroke(); word(c, '"I ALWAYS FAIL"', 170, cy + 20, 40, '#fff'); hill(c, '#123650', -3000, 5000, q => 770 + sin(q * .01) * 20);
    const row = sin(t * 4); man(c, x + 10, b - 4, t, { hip: 22, lean: -.1 + row * .25, wind: cut ? 1.3 : .4, eyes: cut ? 'happy' : 'sad', look: t > 2.6 && t < 5.6 ? [-.5, 1] : [.2, 0], feet: [[62, 0], [70, 0]], hands: t > 5.5 && t < 6.1 ? [[-70, 70], [-60, 84]] : [[54 + row * 26, 50], [62 + row * 26, 58]] }); line(c, [[x + 70 + row * 20, b - 92], [x + 130 - row * 60, b + 70]], 11, '#c98b4a');
    poly(c, [[x - 175, b - 40], [x + 205, b - 40], [x + 150, b + 44], [x - 130, b + 44]], '#8a5230'); box(c, x - 180, b - 48, 392, 14, 6, AMBER); water(c, 34, 'rgba(38,92,130,.3)', t + 1); } });
