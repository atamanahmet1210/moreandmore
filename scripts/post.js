// Sıradaki videoyu üretir ve YouTube + Instagram'a yükler. Yapay zekâ çağrısı yoktur, token harcamaz.
// DRY_RUN=1: yalnızca üretir, hiçbir yere yüklemez.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { pathToFileURL } from 'node:url'; import { render } from '../engine/render.js'; import { slot, targets as conf, due } from './slot.js';
const E = process.env, STATE = 'state.json', dry = E.DRY_RUN === '1';
const state = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE)) : {}, save = () => fs.writeFileSync(STATE, JSON.stringify(state, null, 1));
const ids = fs.readdirSync('scenes').filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).sort();
const targets = conf(E), now = slot(), done = p => { (state._slot ??= {})[p] = now; };
if (!dry && !targets.length) throw new Error('Yükleme anahtarları tanımlı değil');
// Her platformun sırası ayrıdır: biri geride kalsa da diğeri boş geçmez. "pending": yükleme sonucu belirsiz, çift paylaşım olmasın diye elle bakılır.
const queue = p => ids.filter(i => !state[i]?.[p]);
const make = async id => { const { default: s } = await import(pathToFileURL(path.resolve('scenes', id + '.js'))), file = await render(id); console.log('üretildi', file); return { id, s, file, tags: s.tags.map(t => '#' + t).join(' ') }; };
if (dry) { await make(E.SCENE || ids[0]); process.exit(0); }
const j = async (r, w) => { const b = await r.json().catch(() => ({})); if (!r.ok) throw new Error(`${w}: ${r.status} ${JSON.stringify(b.error?.message || b.error || b)}`); return b; };
const api = {
  async youtube({ s, file, tags }, mark) {
    const tk = await j(await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ client_id: E.YT_CLIENT_ID, client_secret: E.YT_CLIENT_SECRET, refresh_token: E.YT_REFRESH_TOKEN, grant_type: 'refresh_token' }) }), 'YouTube oturumu');
    const body = fs.readFileSync(file), auth = { Authorization: 'Bearer ' + tk.access_token };
    const r = await fetch('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', { method: 'POST', headers: { ...auth, 'Content-Type': 'application/json', 'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': String(body.length) }, body: JSON.stringify({ snippet: { title: s.title.slice(0, 100), description: `${s.caption}\n\n${tags} #shorts`, tags: s.tags, categoryId: '27', defaultLanguage: 'en' }, status: { privacyStatus: E.YT_PRIVACY || 'public', selfDeclaredMadeForKids: false } }) });
    if (!r.ok) await j(r, 'YouTube başlatma'); mark();
    return (await j(await fetch(r.headers.get('location'), { method: 'PUT', headers: { ...auth, 'Content-Type': 'video/mp4' }, body }), 'YouTube yükleme')).id;
  },
  async instagram({ id, s, file, tags }, mark) { // Meta videoyu herkese açık adresten çeker
    try { execFileSync('gh', ['release', 'view', 'media'], { stdio: 'ignore' }); } catch { execFileSync('gh', ['release', 'create', 'media', '--title', 'media', '--notes', 'video files']); }
    execFileSync('gh', ['release', 'upload', 'media', file, '--clobber']);
    const url = `https://github.com/${E.GITHUB_REPOSITORY}/releases/download/media/${id}.mp4`, G = 'https://graph.instagram.com/v23.0', h = { Authorization: 'Bearer ' + E.IG_TOKEN };
    const post = (p, b, w) => fetch(`${G}/${p}`, { method: 'POST', headers: h, body: new URLSearchParams(b) }).then(r => j(r, w));
    const me = await j(await fetch(`${G}/me?fields=user_id`, { headers: h }), 'Instagram hesabı'), c = await post(`${me.user_id}/media`, { media_type: 'REELS', video_url: url, caption: `${s.caption}\n\n${tags}`, share_to_feed: 'true' }, 'Instagram hazırlık');
    for (let i = 0; ; i++) { const q = await j(await fetch(`${G}/${c.id}?fields=status_code,status`, { headers: h }), 'Instagram durum'); if (q.status_code === 'FINISHED') break; if (q.status_code === 'ERROR' || i > 40) throw new Error('Instagram işleme: ' + q.status); await new Promise(r => setTimeout(r, 10000)); }
    mark(); return (await post(`${me.user_id}/media_publish`, { creation_id: c.id }, 'Instagram yayın')).id;
  }
};
let bad = 0; const made = {};
for (const p of due(state, E)) {
  const id = queue(p)[0]; if (!id) { bad = 1; done(p); save(); console.error(p + ': Kuyruk boş, scenes/ klasörüne yeni sahne eklenmeli'); continue; }
  try { const v = made[id] ??= await make(id); state[id] ??= {}; state[id][p] = await api[p](v, () => { state[id][p] = 'pending'; done(p); save(); }); done(p); state[id].at = new Date().toISOString(); console.log(p, id, 'tamam', state[id][p]); } catch (e) { bad = 1; console.error(p, id, e.message); }
  save();
}
const left = Math.min(...targets.map(p => queue(p).length)); console.log('kuyrukta kalan', left);
if (E.GITHUB_OUTPUT) fs.appendFileSync(E.GITHUB_OUTPUT, `left=${left}\n`);
process.exitCode = bad;
