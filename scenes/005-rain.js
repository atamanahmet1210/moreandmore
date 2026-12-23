import { sky, vignette, glow, cam, figure, text, endline, mark, line, seg, ease, out, lerp, mix, rng, clamp, walk, swing, ground, box, dot, AMBER, INK } from '../engine/lib.js';
const px = t => 1500 * ease(seg(t, 1.6, 7.6));
export default { title: 'Waiting for the rain to stop 🌧️', caption: 'Some clouds do not pass. You pass them.\n\nWhat are you still waiting for?', tags: ['takeaction', 'discipline', 'mindset', 'stickman', 'animation'],
  dur: 11, seed: 42, drop: 1.6, hits: [[1.6, 'thud'], [6.2, 'chime'], [8.3, 'tick']],
  draw(c, t) { const k = ease(seg(t, 3, 7)), e = ease(seg(t, 7, 8.4)), x = 120 + px(t); sky(c, mix('#26313f', '#4c7f9c', k), mix('#5a6675', '#ffd08c', k), 5, t);
    cam(c, lerp(lerp(0, x, ease(seg(t, 1.6, 4))), 800, e), lerp(-200, -330, e), lerp(1.2, .5, e), () => { glow(c, 1750, -620, 1000, '#ffe9a8', k); if (k > 0) { c.globalAlpha = k; dot(c, 1750, -700, 95, '#fffbe6'); c.globalAlpha = 1; }
      ground(c, '#18222c'); const r = rng(6); for (let i = 0; i < 60; i++) { const gx = 700 + r() * 1700, gh = 14 + r() * 34; line(c, [[gx, 2], [gx + Math.sin(t * 2 + i) * 6, -gh]], 5, '#18222c'); if (i % 4 === 0) dot(c, gx + Math.sin(t * 2 + i) * 6, -gh - 6, 10, i % 8 ? AMBER : '#ff7d5c'); }
      c.strokeStyle = 'rgba(200,225,245,.55)'; c.lineWidth = 4; for (let i = 0; i < 90; i++) { const rx = -640 + r() * 1080, q = (r() + t * 1.7) % 1, y = -640 + q * 640; c.beginPath(); c.moveTo(rx, y); c.lineTo(rx - 5, Math.min(0, y + 34)); c.stroke(); }
      for (let i = 0; i < 15; i++) dot(c, -600 + i * 72 + Math.sin(t + i) * 6, -680 + Math.sin(i * 2.4) * 34, 82 + Math.sin(i * 1.7) * 18, i % 2 ? '#39434f' : '#424d5a');
      figure(c, { x: -190, t, scarf: '#8d93a6', wind: .1, eyes: 'sad', look: [.2, -.8 + e * .5], lean: .06, hands: [[-14, 104], [24, 102]] });
      const mv = t > 1.6 && t < 7.5; figure(c, { x, t, wind: mv ? 1 : .5, lean: mv ? .14 : 0, eyes: k > .5 ? 'happy' : 'open', look: [.4, 0], feet: mv ? walk(x) : undefined, hands: mv ? swing(x) : undefined }); });
    vignette(c); const a = 1 - seg(t, 7.4, 7.9); text(c, 'WAITS FOR SUN', 330, { size: 46, x: 285, a, col: '#dfe2ec' }); text(c, 'WALKS ANYWAY', 330, { size: 46, x: 790, a, col: AMBER });
    endline(c, t, 8.2, "IT DIDN'T STOP RAINING.", 'HE LEFT THE CLOUD.'); mark(c); } };
