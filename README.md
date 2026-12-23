# more&more
Original hand-coded stickman metaphor shorts. Every scene is one file in `scenes/`.
- `node engine/render.js 001-seed` renders one video to `out/`
- `DRY_RUN=1 SCENE=001-seed node scripts/post.js` renders without uploading
- `.github/workflows/post.yml` posts the next scene twice a day; `state.json` records what was posted
- Shared props, poses and the `S({...})` scene wrapper live in `engine/kit.js`
- Backup cron triggers are skipped once a slot has been posted (`scripts/slot.js`)
