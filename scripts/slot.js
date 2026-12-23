// GitHub zamanlayıcısı bazen tetiklemeyi atlar. Her paylaşım saatinde birkaç yedek deneme vardır; o saatin videosu çıktıysa yedek atlanır.
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
export const slot = (now = new Date(process.env.NOW || Date.now())) => { const h = now.getUTCHours(), d = new Date(now); if (h < 16) d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10) + (h >= 16 && h < 23 ? 'T16' : 'T23'); };
export const targets = E => [E.YT_REFRESH_TOKEN && 'youtube', E.IG_TOKEN && 'instagram'].filter(Boolean);
export const due = (state, E) => targets(E).filter(p => E.GITHUB_EVENT_NAME !== 'schedule' || state._slot?.[p] !== slot());
if (import.meta.url === pathToFileURL(process.argv[1]).href) { const s = fs.existsSync('state.json') ? JSON.parse(fs.readFileSync('state.json')) : {}, t = targets(process.env); console.log(`due=${!t.length || due(s, process.env).length > 0}`); }
