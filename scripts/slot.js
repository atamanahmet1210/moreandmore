// GitHub zamanlayıcısı saatlerce geç başlayabiliyor. Bu yüzden tetikleme erkenden denenir, erken gelen çalışma tam saati bekler; o saatin videosu çıktıysa diğerleri atlanır.
// Hedefler UTC: 16:17 (T16, pencere 11-18) ve 23:17 (T23, pencere 18-11). Hedeften sonra gelen çalışma beklemeden paylaşır.
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const clock = () => new Date(process.env.NOW || Date.now());
export const slot = (now = clock()) => { const h = now.getUTCHours(), d = new Date(now); if (h < 11) d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10) + (h >= 11 && h < 18 ? 'T16' : 'T23'); };
export const wait = (now = clock()) => Math.max(0, Math.ceil((new Date(slot(now) + ':17:00Z') - now) / 1000));
export const targets = E => [E.YT_REFRESH_TOKEN && 'youtube', E.IG_TOKEN && 'instagram'].filter(Boolean);
export const due = (state, E) => targets(E).filter(p => E.GITHUB_EVENT_NAME !== 'schedule' || state._slot?.[p] !== slot());
if (import.meta.url === pathToFileURL(process.argv[1]).href) { const s = fs.existsSync('state.json') ? JSON.parse(fs.readFileSync('state.json')) : {}, E = process.env, t = targets(E); console.log(`due=${!t.length || due(s, E).length > 0}\nwait=${E.GITHUB_EVENT_NAME === 'schedule' ? wait() : 0}`); }
