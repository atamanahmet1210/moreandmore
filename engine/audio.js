import { rng } from './lib.js';
const SR = 44100, hz = m => 440 * 2 ** ((m - 69) / 12);
export function wav({ dur, seed, hits = [], drop = 2, bpm = 104 }) { // özgün, kodla sentezlenen müzik
  const N = Math.ceil(dur * SR), L = new Float32Array(N), R = new Float32Array(N), r = rng(seed * 77 + 5);
  const add = (t0, len, fn, g, pan = 0) => { const a = Math.floor(t0 * SR); for (let i = 0; i < len * SR; i++) { const j = a + i; if (j < 0 || j >= N) continue; const v = fn(i / SR) * g; L[j] += v * (1 - pan * .5); R[j] += v * (1 + pan * .5); } };
  const root = 45 + Math.floor(r() * 7), prog = [[0, 3, 7, 10], [-4, 0, 3, 7], [3, 7, 10, 14], [-2, 2, 5, 10]], b = 60 / bpm, sin = Math.sin, P = Math.PI * 2;
  const off = Math.floor(r() * 4), pat = Array.from({ length: 16 }, () => r() < .62 ? Math.floor(r() * 4) : -1);
  for (let bar = 0; bar * b * 4 < dur; bar++) { const T = bar * b * 4, ch = prog[(bar + off) % 4];
    for (const n of ch) { const f = hz(root + 12 + n); add(T, b * 4 + .4, t => (sin(P * f * t) + .5 * sin(P * f * 1.004 * t) + .22 * sin(P * f * 2 * t)) * Math.min(1, t / .5) * Math.min(1, Math.max(0, (b * 4 + .4 - t) / .5)), .035, n % 2 ? .5 : -.5); }
    for (let i = 0; i < 16; i++) { const at = T + i * b / 4; if (pat[i] >= 0) { const f = hz(root + 24 + ch[pat[i]]); add(at, .7, t => (sin(P * f * t) + .35 * sin(P * f * 3 * t) * Math.exp(-t * 18)) * Math.exp(-t * 6), at < drop ? .05 : .085, r() - .5); }
      if (at >= drop) { if (i % 8 === 0 || i === 11) add(at, .4, t => sin(P * (46 * t + 9 * (1 - Math.exp(-t * 28)))) * Math.exp(-t * 7), .5);
        if (i % 8 === 4) add(at, .22, t => ((Math.random() * 2 - 1) * .7 + sin(P * 190 * t) * .4) * Math.exp(-t * 20), .16);
        if (i % 2 === 0) add(at, .05, () => 0, 0), add(at, .05, t => (Math.random() * 2 - 1) * Math.exp(-t * 90), .055, .3); } }
    if (T + b * 4 > drop) { const f = hz(root - 12 + ch[0]); add(Math.max(T, drop), b * 3.8, t => Math.tanh(1.8 * sin(P * f * t)) * Math.min(1, t * 40) * Math.exp(-t * .6), .15); } }
  for (const [t0, kind] of hits) {
    if (kind === 'thud') add(t0, .35, t => (sin(P * (70 * t + 5 * (1 - Math.exp(-t * 30)))) + (Math.random() - .5) * Math.exp(-t * 50)) * Math.exp(-t * 11), .5);
    if (kind === 'chime') [0, 7, 12].forEach((n, i) => add(t0 + i * .05, 1.2, t => sin(P * hz(root + 36 + n) * t) * Math.exp(-t * 4), .09, i - 1));
    if (kind === 'tick') add(t0, .06, t => sin(P * 1500 * t) * Math.exp(-t * 80), .14);
  }
  const buf = Buffer.alloc(44 + N * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N; i++) { const fade = Math.min(1, i / 800, (N - i) / (SR * .35)); buf.writeInt16LE(Math.tanh(L[i] * 1.25) * fade * 30000 | 0, 44 + i * 4); buf.writeInt16LE(Math.tanh(R[i] * 1.25) * fade * 30000 | 0, 46 + i * 4); }
  return buf;
}
