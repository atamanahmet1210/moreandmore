import { sky, vignette, glow, cam, figure, text, endline, mark, seg, ease, lerp, mix, walk, AMBER, INK, clamp } from '../engine/lib.js';
const B = 150, HH = 92, WX = 620, L = ['FAILED', 'DOUBT', 'FEAR', '"NO"', 'SHAME', 'TOO LATE'];
const slot = [[2, 0], [1, 0], [0, 0], [2, 1], [1, 1], [2, 2]], T = i => 3.9 + i * .47, F = .42;
const col = ['#4a5270', '#565a78', '#645f7c', '#4f5876', '#6b6078', '#5a5674'];
function stone(c, x, y, r, i, warm) { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = mix(col[i], '#c9803f', warm); c.beginPath(); c.roundRect(-B / 2 + 2, -HH / 2 + 1, B - 4, HH - 2, 13); c.fill(); c.fillStyle = 'rgba(255,255,255,.13)'; c.beginPath(); c.roundRect(-B / 2 + 2, -HH / 2 + 1, B - 4, 13, 7); c.fill(); c.font = '700 26px SG'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(L[i], 0, 5); c.restore(); }
const sx = k => WX - B * (2.5 - k);
export default {
  title: 'It was never just weight 🪨', caption: 'You carried it this far. Now stand on it.\n\nWhich stone was the heaviest for you?', tags: ['mindset', 'resilience', 'nevergiveup', 'stickman', 'animation'],
  dur: 11, seed: 11, drop: 3.9, hits: [...slot.map((_, i) => [T(i) + F, 'thud']), [8.5, 'chime'], [8.9, 'tick']],
  draw(c, t) {
    const w = ease(seg(t, 7.6, 9)); sky(c, mix('#20233f', '#6b4a78', w), mix('#5f5a80', '#ffab5c', w), 7, t);
    const wx = -420 + 480 * (t < 3 ? t / 3 - Math.sin(t / 3 * 2 * Math.PI) * .02 : 1), left = 6 - L.filter((_, i) => t > T(i)).length, load = clamp(left / 6);
    // tırmanış: 4 sıçrama
    const J = [[6.95, sx(0), -HH], [7.35, sx(1), -2 * HH], [7.75, sx(2), -3 * HH], [8.15, WX + 130, -4 * HH]]; let x = wx, y = 0, air = 0;
    for (const [s, X, Y] of J) if (t > s) { const k = seg(t, s, s + .34); x = lerp(x, X, k); y = lerp(y, Y, k) - Math.sin(k * Math.PI) * 62; air = k < 1 ? Math.sin(k * Math.PI) : 0; }
    const f = ease(seg(t, 2.4, 3.8)), cl = ease(seg(t, 6.9, 8.8));
    const cx = lerp(lerp(wx + 60, 240, f), 520, cl), cy = lerp(lerp(-250, -230, f), -430, cl), z = lerp(lerp(1.16, .98, f), 1.1, cl);
    cam(c, cx, cy, z, () => {
      glow(c, WX + 420, -560, 900, '#ffd08a', .2 + .75 * w);
      c.fillStyle = '#14152a'; c.fillRect(-2000, 0, 5000, 1800); c.beginPath(); c.roundRect(WX, -4 * HH, 2400, 2200, 14); c.fill(); c.fillStyle = 'rgba(255,190,110,' + (.12 + .6 * w) + ')'; c.fillRect(WX + 10, -4 * HH, 2380, 6);
      const lean = lerp(.02, .55, load) * (t < 6.9 ? 1 : 0), hip = lerp(132, 106, load), up = t > 3 && t < 3.8;
      const S = [wx + Math.sin(lean) * 104, -hip - 13 - Math.cos(lean) * 104], wob = Math.sin(t * 5.2) * .035;
      for (let i = 5; i >= 0; i--) { const n = 5 - i, lifted = t > T(i); // en üstteki (0) önce iner
        const px = S[0] - 88 - n * 5 + wob * n * 120, py = S[1] + 66 - n * HH * .97, tx = sx(slot[i][0]), ty = -HH / 2 - slot[i][1] * HH;
        if (!lifted) stone(c, px, py, -.05 + wob * n * .6, i, 0); else { const k = seg(t, T(i), T(i) + F); stone(c, lerp(px, tx, k), lerp(py, ty, k * k) - Math.sin(k * Math.PI) * 130, (1 - k) * -.2 + k * 0, i, seg(t, 6.8, 7.4)); } }
      const top = t > 8.5, tr = t > 3.9 && t < 6.8 ? Math.sin((t - 3.9) / .47 * Math.PI * 2) : 0;
      figure(c, { x, y, lean: t > 6.9 && !top ? .16 : lean, hip: hip - air * 0, t, wind: top ? 1.15 : .55, eyes: top ? 'happy' : t < 3.8 ? 'sad' : 'open', look: up ? [.3, -.9] : [.2, top ? -.3 : .1],
        feet: t < 3 ? walk(wx) : air ? [[-34, -26 * air], [34, -46 * air]] : [[-22, 0], [22, 0]],
        hands: top ? [[-78, -80 + Math.sin(t * 6) * 6], [78, -80 - Math.sin(t * 6) * 6]] : t < 3.9 ? [[-44, 56], [-34, 66]] : t < 6.8 ? [[30 + tr * 30, 20 - tr * 60], [44 + tr * 36, 26 - tr * 60]] : [[-40, 40], [48, 10]] });
    });
    vignette(c); text(c, 'EVERYTHING HE CARRIED', 330, { size: 62, a: 1 - seg(t, 6.6, 7) });
    endline(c, t, 8.7, 'IT WAS NEVER WEIGHT.', 'IT WAS STAIRS.'); mark(c);
  }
};
