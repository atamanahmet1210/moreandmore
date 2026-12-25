// node engine/render.js <sahne> [--stills]
import { spawn } from 'node:child_process'; import { once } from 'node:events'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { canvas, opener, W, H, FPS } from './lib.js'; import hooks from './hooks.js'; import { wav } from './audio.js';
export const load = async id => opener((await import(pathToFileURL(path.resolve('scenes', id + '.js')))).default, hooks[id.split('-')[0]]);
export async function render(id, outDir = 'out') {
  const s = await load(id); fs.mkdirSync(outDir, { recursive: true });
  const cv = canvas(), c = cv.getContext('2d'), a = `${outDir}/${id}.wav`, mp4 = `${outDir}/${id}.mp4`; fs.writeFileSync(a, wav(s));
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', FPS, '-i', '-', '-i', a, '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', '-t', s.dur, '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = once(ff, 'close');
  for (let i = 0; i < Math.round(s.dur * FPS); i++) { c.reset(); s.draw(c, i / FPS); if (!ff.stdin.write(Buffer.from(cv.data()))) await once(ff.stdin, 'drain'); }
  ff.stdin.end(); const [code] = await done; fs.unlinkSync(a); if (code) throw new Error('ffmpeg ' + code); return mp4;
}
export async function stills(id, dir) {
  const s = await load(id); const { createCanvas } = await import('@napi-rs/canvas');
  const n = 10, sheet = createCanvas(5 * 400, 2 * 711), g = sheet.getContext('2d'), cv = canvas(), c = cv.getContext('2d');
  for (let i = 0; i < n; i++) { c.reset(); s.draw(c, .3 + i * (s.dur - .5) / (n - 1)); g.drawImage(cv, (i % 5) * 400, Math.floor(i / 5) * 711, 400, 711); }
  fs.writeFileSync(`${dir}/${id}.jpg`, sheet.toBuffer('image/jpeg'));
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) { const [id, st, dir] = process.argv.slice(2); if (st === '--stills') await stills(id, dir || 'out'); else console.log(await render(id)); }
