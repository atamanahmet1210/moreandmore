import { sky, vignette, glow, cam, figure, text, endline, mark, seg, ease, lerp, mix, walk, swing, line, AMBER, out } from '../engine/lib.js';
const h = x => -Math.sin(x * .0011) * 150 - Math.sin(x * .0031 + 1) * 48 - x * .045, GAP = 330, N = 26;
const pos = t => t < 1.9 ? 0 : t < 3.4 ? 330 * ease((t - 1.9) / 1.5) : 330 + 330 * (t - 3.4) + 105 * (t - 3.4) ** 2;
const E0 = 8.3, P = t => pos(Math.min(t, E0));
const lit = Array.from({ length: N }, (_, i) => { for (let t = 0; t < 12; t += .02) if (P(t) > (i + 1) * GAP - 130) return t; return 99; });
export default {
  title: 'You only need the next step 🏮', caption: 'The road lights up after you move, not before.\n\nWhat is your next small step?', tags: ['motivation', 'juststart', 'mindset', 'stickman', 'animation'],
  dur: 11, seed: 23, drop: 3.4, hits: [...lit.filter(t => t < 9).map(t => [t, 'chime']), [8.6, 'tick']],
  draw(c, t) {
    const x = P(t), sun = ease(seg(t, 6.6, 9.4)); sky(c, mix('#070b18', '#33466f', sun), mix('#111a30', '#ff9d5c', sun), 12, t);
    const zo = ease(seg(t, 3.2, 8.6)), z = lerp(1.3, .52, zo), cx = lerp(x + 40, x - 380, zo), cy = lerp(h(x) - 150, h(x) - 90, zo);
    cam(c, cx, cy, z, () => {
      glow(c, x + 700, h(x) - 260, 1700, '#ffb870', sun * .8);
      for (const [k, col, dy] of [[.4, mix('#0c1326', '#5a5474', sun), -210], [.7, mix('#0a1020', '#3d3a58', sun), -80]]) { c.fillStyle = col; c.beginPath(); c.moveTo(cx - 2000, 4000); for (let q = cx - 2000; q < cx + 2000; q += 40) c.lineTo(q, h(cx) + dy - Math.sin((q - cx * (1 - k)) * .0024 * (2 - k)) * 130); c.lineTo(cx + 2000, 4000); c.fill(); }
      c.fillStyle = mix('#05070e', '#151325', sun); c.beginPath(); c.moveTo(cx - 2000, 4000); for (let q = cx - 2000; q < cx + 2000; q += 20) c.lineTo(q, h(q)); c.lineTo(cx + 2000, 4000); c.fill();
      for (let i = 0; i < N; i++) { const X = (i + 1) * GAP, Y = h(X), k = out(seg(t, lit[i], lit[i] + .35)); if (t < lit[i] - 0 && t < 90) { c.globalAlpha = .35; }
        const post = k > 0 ? '#191a26' : mix('#0b0f1b', '#2a2740', sun); line(c, [[X, Y + 6], [X, Y - 250], [X + 36, Y - 262]], 10, post); c.fillStyle = k > 0 ? mix('#2a2a36', '#ffe2a0', k) : post; c.beginPath(); c.roundRect(X + 20, Y - 262, 34, 46, 9); c.fill(); c.globalAlpha = 1;
        if (k > 0) { glow(c, X + 37, Y - 236, 420 + 90 * (1 - k), '#ffb648', .7 * k); glow(c, X + 37, Y - 236, 70, '#fff0c8', k); } }
      const mv = t > 1.9 && t < E0, y = h(x); glow(c, x + 62, y - 160, 260, '#ffb648', .5 * (1 - sun * .6));
      figure(c, { x, y, t, lean: mv ? .1 : 0, wind: mv ? 1 : .4, ink: mix('#03040a', '#0d0f16', sun), eyes: t < 1.9 ? 'sad' : t > E0 ? 'happy' : 'open', look: t < 1.9 ? [Math.sin(t * 3) * .8, .1] : [.4, 0], feet: mv ? walk(x) : [[-20, 0], [20, 0]], hands: [mv ? swing(x)[0] : t > E0 ? [-50, 60] : [-16, 106], [64, 44]] });
      c.fillStyle = '#ffe2a0'; c.beginPath(); c.roundRect(x + 58, y - 196, 28, 38, 8); c.fill(); glow(c, x + 72, y - 178, 60, '#fff0c8', .9);
    });
    vignette(c); text(c, "HE COULDN'T SEE THE ROAD", 330, { size: 58, a: seg(t, -.1, .1) * (1 - seg(t, 3, 3.4)) });
    endline(c, t, 8.5, 'IT ONLY LIGHTS UP', 'WHEN YOU MOVE.'); mark(c);
  }
};
