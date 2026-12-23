import * as K from '../engine/kit.js';
const { S, P, E, kf, man, hill, poly, cloud, stars, water, flame, word, flag, birds, glow, line, box, dot, ground, seg, ease, out, lerp, mix, clamp, rng, sin, cos, PI, AMBER, GREY, INK } = K;
export default S({ title: 'You only saw the frame 🖼️', caption: 'Nobody posts the rest of the room.\n\nWho do you compare yourself to?', tags: ['comparison', 'socialmedia', 'mindset'], seed: 175, drop: 4.6, hits: [[4.6, 'thud'], [5.2, 'thud']],
  sky: ['#3a2f52', '#7a5a78', '#2f3f60', '#8f8aa8'], w: [4.6, 6], end: [8, 'YOU SAW THE FRAME.', 'NOT THE ROOM.'], labels: [["HIS LIFE LOOKS PERFECT", 0, 4.3]],
  cam: t => [lerp(-20, 30, E(t, 4.4, 6)), -250, lerp(1.18, .92, E(t, 4.4, 6))],
  world(c, t, w) { const d = E(t, 4.6, 5.8); ground(c, '#221c33'); const R = 210; glow(c, R, -270, 330, '#ffd88c', .8 * (1 - d) + .1);
    for (const [x, y, a, s] of [[380, -40, .2, 74], [450, -34, -.3, 66], [404, -98, .5, 60], [20, -26, .4, 50]]) { c.save(); c.translate(x, y); c.rotate(a); box(c, -s / 2, -s / 2, s, s, 6, '#6a5a72'); c.restore(); } const r = rng(4); for (let i = 0; i < 26; i++) { c.save(); c.translate(60 + r() * 420, -6 - r() * 14); c.rotate(r() * 3); box(c, -17, -11, 34, 22, 2, i % 3 ? '#d9d3e2' : '#e59a8e'); c.restore(); }
    line(c, [[60, -640], [90, -560], [70, -500]], 6, '#1a1528'); for (let i = 0; i < 4; i++) { const k = (t * 1.1 + i / 4) % 1; dot(c, 72, -500 + 480 * k * k, 6, '#8ec8ee'); } box(c, 40, -30, 66, 34, 8, '#54607e');
    const ok = t < 5.4; man(c, R, -60, t, { s: .8, scarf: GREY, ...(ok ? P.cheer(t) : { ...P.slump, wind: .1 }) }); if (ok) { poly(c, [[R + 44, -372], [R + 92, -372], [R + 82, -330], [R + 54, -330]], AMBER); box(c, R + 62, -332, 12, 26, 2, AMBER); } box(c, R - 80, -60, 160, 60, 6, '#4a3e5c');
    c.save(); c.translate(0, -d * 1700); c.fillStyle = '#54416a'; c.beginPath(); c.rect(-60, -1800, 1400, 1802); c.roundRect(R - 118, -400, 236, 262, 4); c.fill('evenodd'); c.strokeStyle = AMBER; c.lineWidth = 20; c.strokeRect(R - 122, -404, 244, 270); c.restore();
    man(c, -190, 0, t, t < 5.2 ? P.slump : { look: [.7, 0], eyes: 'open', wind: .5 }, { look: t < 4.4 ? [.4, .1] : [.7, -.1], lean: t < 4.4 ? .14 : 0 }); } });
