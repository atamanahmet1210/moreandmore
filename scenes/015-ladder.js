import * as K from '../engine/kit.js';
const { S, P, E, kf, man, hill, poly, cloud, stars, water, flame, word, flag, birds, glow, line, box, dot, ground, seg, ease, out, lerp, mix, clamp, rng, sin, cos, PI, AMBER, GREY, INK } = K;
const ry = t => -900 * E(t, 1.2, 7.4);
export default S({ title: 'Make the steps smaller 🪜', caption: 'The goal can stay big. The step should not.\n\nWhat is one rung you could reach today?', tags: ['goals', 'smallsteps', 'mindset'], seed: 131, drop: 1.4, hits: [[1.1, 'thud'], [2.6, 'thud'], [4.1, 'thud'], [7.5, 'thud']],
  sky: ['#27355c', '#7b6f96', '#4c5fa0', '#ffbf7d'], w: [5, 8], end: [8, 'SHRINK THE STEP.', 'NOT THE DREAM.'], labels: [['TWO LADDERS. SAME HEIGHT.', 0, 4.4]],
  cam: t => [kf(t, [2.6, 0], [4.2, 150], [6.2, 150], [7.8, 0]), kf(t, [2.6, -230], [6.4, -900], [7.8, -440]), kf(t, [2.6, .98], [4.2, 1.1], [6.2, 1.1], [7.8, .7])],
  world(c, t, w) { glow(c, 0, -1000, 1100, '#ffd694', .2 + .6 * w); ground(c, '#161a30'); box(c, 300, -900, 2000, 2000, 10, '#161a30'); box(c, -2300, -900, 2000, 2000, 10, '#161a30');
    for (const [x, gap, col] of [[-245, 300, GREY], [245, 60, '#c98b4a']]) { for (let y = gap; y < 930; y += gap) line(c, [[x - 48, -y], [x + 48, -y]], 11, col); for (const q of [-48, 48]) line(c, [[x + q, 0], [x + q, -950]], 13, col); }
    const j = Math.abs(sin(t * 2.1)) ** .8 * 95; man(c, -245, t < 7 ? -j : 0, t, t < 7 ? { ...P.climb(0), scarf: GREY, eyes: 'sad', hands: [[-56, -88], [58, -88]], feet: [[-22, -j * .1], [22, 0]] } : { ...P.slump, scarf: GREY, look: [.7, -.9] });
    const top = E(t, 7.4, 7.9); man(c, lerp(245, 390, top), ry(t) - sin(top * PI) * 60, t, t < 7.4 ? P.climb(-ry(t) / 19) : P.cheer(t)); } });
