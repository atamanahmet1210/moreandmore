import { sky, vignette, glow, cam, figure, text, endline, mark, line, seg, ease, lerp, mix, rng, clamp, AMBER, INK, out } from '../engine/lib.js';
const G0 = 1.4, G1 = 7.6;
function branch(c, x, y, a, len, d, g, r, tips) {
  const k = out(seg(g, d * .1, d * .1 + .42)), bend = (r() - .5) * .3, sp = .24 + r() * .22, l2 = .72 + r() * .13; const kids = d < 7;
  const ex = x + Math.cos(a + bend) * len * k, ey = y + Math.sin(a + bend) * len * k;
  if (k > 0) line(c, [[x, y], [ex, ey]], Math.max(3, 40 * .68 ** d * (.1 + .9 * g)), INK);
  if (kids) { branch(c, ex, ey, a + bend - sp, len * l2, d + 1, k > .5 ? g : 0, r, tips); branch(c, ex, ey, a + bend + sp, len * l2, d + 1, k > .5 ? g : 0, r, tips); }
  if (d > 4 && k > .6) tips.push([ex, ey, r()]); else r();
}
export default {
  title: 'Stop digging it up 🌱', caption: 'Trust the days you cannot see.\n\nWhat are you checking too often?', tags: ['discipline', 'patience', 'mindset', 'stickman', 'animation'],
  dur: 11, seed: 3, drop: 1.4, hits: [[1.4, 'thud'], [7.9, 'chime'], [8.2, 'tick']],
  draw(c, t) {
    const g = ease(seg(t, G0, G1)), p = seg(t, G0, G1), night = t > G0 && t < G1 ? (Math.sin((t - G0) * 7) * .5 + .5) * .45 : 0;
    sky(c, mix(mix('#274c5e', '#5a3558', p), '#0c1524', night), mix(mix('#d79a6c', '#f08a4b', p), '#3a3550', night), 4, t);
    const z = lerp(1.22, .92, ease(seg(t, 2.4, 7.4)));
    cam(c, 0, lerp(-140, -330, ease(seg(t, 2.4, 7.4))), z, () => {
      glow(c, 240, -420 * g - 100, 700, '#ffcf80', .15 + .3 * g);
      c.fillStyle = '#17141f'; c.beginPath(); c.moveTo(-1400, 0); for (let x = -1400; x <= 1400; x += 60) c.lineTo(x, Math.sin(x * .011) * 5); c.lineTo(1400, 1800); c.lineTo(-1400, 1800); c.fill();
      // ağaç
      const tips = []; branch(c, 300, 4, -Math.PI / 2, 190, 0, g, rng(5), tips);
      const lf = seg(g, .6, .95); for (const [x, y, q] of tips) { const R = (13 + q * 22) * out(clamp(lf * 1.6 - q * .6)); if (R > 0) { c.globalAlpha = .92; c.fillStyle = mix('#ffb02e', '#ff6f3c', q); c.beginPath(); c.arc(x + Math.sin(t * 2 + q * 9) * 4, y, R, 0, 7); c.fill(); } } c.globalAlpha = 1;
      // düşen yapraklar
      if (t > 7) { const r = rng(9); for (let i = 0; i < 16; i++) { const v = 130 + r() * 90, y = -720 + r() * 400 + (t - 7) * v, x = 60 + r() * 520 + Math.sin(t * 2 + i) * 30; if (y < -6) { c.fillStyle = AMBER; c.beginPath(); c.ellipse(x, y, 10, 5, t * 2 + i, 0, 7); c.fill(); } } }
      // sol: sürekli kazıp bakan
      const cyc = (t % 1.15) / 1.15, late = t > 8, up = late ? 1 : ease(Math.sin(Math.PI * cyc) * 1.35);
      c.fillStyle = '#2a2130'; c.beginPath(); c.ellipse(-190, 0, 62, 24 + 7 * up, 0, Math.PI, 0); c.fill(); c.fillStyle = '#09080d'; c.beginPath(); c.ellipse(-190, 0, 36, 10, 0, 0, 7); c.fill();
      const hy = lerp(112, 22, up), hx = lerp(62, 78, up), lean = lerp(.95, .28, up), hip = lerp(84, 118, up), ax = -300;
      figure(c, { x: ax, face: 1, lean, hip, t, scarf: '#8d93a6', wind: .35, eyes: 'sad', look: late ? [.6, -.9] : [.2, .5 - up * .3], feet: [[-34, 0], [30, 0]], hands: [[hx - 14, hy + 6], [hx, hy]] });
      const sx = ax + Math.sin(lean) * 104 + hx + 6, sy = -hip - 13 - Math.cos(lean) * 104 + hy - 14; c.fillStyle = '#c98b4a'; c.beginPath(); c.ellipse(sx, sy, 14, 10, .5, 0, 7); c.fill();
      // sağ: sulayıp güvenen
      const sit = ease(seg(t, 7.2, 8)), pour = t < 7.1 ? clamp(Math.sin(t * 2.7) * 2) : 0;
      if (sit < 1) { const X = 160, S = [X + Math.sin(.08) * 104, -132 - 13 - 104], h = [62, 40]; figure(c, { x: X, lean: .08, t, wind: .8, look: [.4, .3 - g * .9], eyes: g > .5 ? 'happy' : 'open', hip: lerp(132, 60, sit), feet: [[-20, 0], [lerp(20, 80, sit), 0]], hands: [[-14, 104], h] });
        if (sit < .05) { c.save(); c.translate(S[0] + 62, S[1] + 48); c.rotate(pour * .6); c.fillStyle = '#e8e2d5'; c.beginPath(); c.roundRect(-8, 0, 58, 46, 8); c.fill(); line(c, [[48, 34], [84, 6]], 9, '#e8e2d5'); c.restore();
          if (pour > .5) for (let i = 0; i < 9; i++) { const k = (t * 2.2 + i / 9) % 1; c.fillStyle = '#bfe6ff'; c.beginPath(); c.arc(300 + k * 22 + (i % 3) * 7, -168 + k * k * 165, 4.5, 0, 7); c.fill(); } } }
      else figure(c, { x: 215, face: -1, lean: -.16, hip: 26, t, wind: .5, eyes: 'happy', feet: [[82, 0], [104, 0]], hands: [[42, 78], [54, 76]] });
    });
    vignette(c);
    const la = 1 - seg(t, 7.6, 8); text(c, 'CHECKS DAILY', 330, { size: 47, x: 285, a: la, col: '#dfe2ec' }); text(c, 'WATERS DAILY', 330, { size: 47, x: 790, a: la, col: AMBER });
    text(c, 'DAY ' + Math.round(lerp(1, 1000, p * p)), 440, { size: 84, a: la });
    endline(c, t, 8.2, 'STOP DIGGING UP', 'WHAT YOU PLANTED.'); mark(c);
  }
};
