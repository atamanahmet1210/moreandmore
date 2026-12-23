// node brand/make.js → brand/avatar.png (800x800), brand/banner.png (2048x1152)
import fs from 'node:fs'; import { createCanvas } from '@napi-rs/canvas';
import { figure, glow, line, text, walk, swing, box, AMBER, INK } from '../engine/lib.js';
const bg = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#33265c'); g.addColorStop(.6, '#a8486a'); g.addColorStop(1, '#f0905a'); c.fillStyle = g; c.fillRect(0, 0, w, h); };
{ const cv = createCanvas(800, 800), c = cv.getContext('2d'); bg(c, 800, 800); glow(c, 430, 400, 430, '#ffcf80', .75);
  figure(c, { x: 415, y: 1590, s: 4.1, t: 1.35, wind: .72, eyes: 'open', hands: [[-16, 108], [16, 108]] });
  line(c, [[415 - 19 * 4.1, 1590 - 258 * 4.1], [415 + 19 * 4.1, 1590 - 256 * 4.1]], 27 * 4.1, AMBER);
  fs.writeFileSync('brand/avatar.png', cv.toBuffer('image/png')); }
{ const W = 2048, H = 1152, cv = createCanvas(W, H), c = cv.getContext('2d'); bg(c, W, H); glow(c, 1500, 560, 620, '#ffcf80', .6);
  // güvenli alan: ortadaki 1235x338 (y 407-745)
  const gy = 725; c.fillStyle = INK; c.fillRect(0, gy, W, H);
  for (let i = 0; i < 9; i++) box(c, 1330 + i * 90, gy - 16 * (i + 1), 1000, 16 * (i + 1) + 4, 5, INK);
  figure(c, { x: 1290, y: gy, s: .82, t: 1, wind: 1, lean: .1, feet: walk(60), hands: swing(60) });
  text(c, 'more&more', 520, { size: 104, x: 780, sp: 0 }); text(c, 'Small steps. Every day.', 622, { size: 44, x: 780, col: AMBER, sp: 0 });
  fs.writeFileSync('brand/banner.png', cv.toBuffer('image/png'));
  const p = createCanvas(1240, 1040), g = p.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, 1240, 1040); g.drawImage(cv, 0, 0, 1240, 697); g.strokeStyle = '#0f0'; g.strokeRect(406.5 * .6055, 407 * .6055, 1235 * .6055, 338 * .6055);
  const { loadImage } = await import('@napi-rs/canvas'), a = await loadImage('brand/avatar.png'); let x = 20; for (const s of [300, 110, 48]) { g.save(); g.beginPath(); g.arc(x + s / 2, 860, s / 2, 0, 7); g.clip(); g.drawImage(a, x, 860 - s / 2, s, s); g.restore(); x += s + 40; }
  fs.writeFileSync(process.argv[2] || 'out/brand.png', p.toBuffer('image/png')); }
