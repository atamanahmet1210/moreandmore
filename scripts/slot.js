// GitHub zamanlayıcısı saatlerce geç başlayabiliyor. Bu yüzden tetikleme erkenden denenir, erken gelen çalışma tam saati bekler; o saatin videosu çıktıysa diğerleri atlanır.
// Hedefler UTC: 16:17 (T16, pencere 11-18) ve 23:17 (T23, pencere 18-11). Hedeften sonra gelen çalışma beklemeden paylaşır.
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const clock = () => new Date(process.env.NOW || Date.now());
// CHANNEL=gece: günde 2 paylaşım, 09:00 ve 17:00 UTC = 12:00 ve 20:00 Türkiye (pencereler 4-13 ve 13-4). PLAN=true: elle başlatılan çalışma da saatini bekler.
const G = process.env.CHANNEL === 'gece', day = (d, back) => { const x = new Date(d); if (back) x.setUTCDate(x.getUTCDate() - 1); return x.toISOString().slice(0, 10); };
// EK: tek seferlik ek yayınlar (UTC). O gün 20:00 yayını çıkınca sıra ek saate geçer; iş akışı bunun için bekleyen yeni bir çalışma başlatır.
export const EK = ['2026-12-28T18'];
const read = () => { const f = process.env.STATE || 'state.json'; return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : {}; };
const extra = (now, base) => { const e = base.endsWith('T17') && EK.find(x => x.slice(0, 10) === base.slice(0, 10)); if (!e) return base; const s = read()._slot || {}, bitti = targets(process.env).every(p => (s[p] || '') >= base); return bitti || now >= new Date(+new Date(e + ':00:00Z') + 2 * 36e5) ? e : base; };
export const slot = (now = clock()) => { const h = now.getUTCHours(); return G ? extra(now, day(now, h < 4) + (h >= 4 && h < 13 ? 'T09' : 'T17')) : day(now, h < 11) + (h >= 11 && h < 18 ? 'T16' : 'T23'); };
export const wait = (now = clock()) => Math.max(0, Math.ceil((new Date(slot(now) + (G ? ':00:00Z' : ':17:00Z')) - now) / 1000));
export const targets = E => [E.YT_REFRESH_TOKEN && 'youtube', E.IG_TOKEN && 'instagram'].filter(Boolean);
const plan = E => E.PLAN === 'true' || E.GITHUB_EVENT_NAME === 'schedule';
export const due = (state, E) => targets(E).filter(p => !plan(E) || state._slot?.[p] !== slot());
if (import.meta.url === pathToFileURL(process.argv[1]).href) { const s = fs.existsSync(process.env.STATE || 'state.json') ? JSON.parse(fs.readFileSync(process.env.STATE || 'state.json')) : {}, E = process.env, t = targets(E); console.log(`due=${!t.length || due(s, E).length > 0}\nwait=${plan(E) ? wait() : 0}\nek=${EK.includes(slot())}`); }
