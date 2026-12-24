# more&more
Original hand-coded stickman metaphor shorts. Every scene is one file in `scenes/`.
- `node engine/render.js 001-seed` renders one video to `out/`
- `DRY_RUN=1 SCENE=001-seed node scripts/post.js` renders without uploading
- `.github/workflows/post.yml` posts the next scene twice a day; `state.json` records what was posted
- Shared props, poses and the `S({...})` scene wrapper live in `engine/kit.js`
- Posts go out at 16:17 and 23:17 UTC. GitHub starts cron runs hours late, so triggers fire all day: the first early run waits for the exact time, the rest are skipped (`scripts/slot.js`)
- First two seconds: `engine/hooks.js` holds the big opening text per scene; `opener()` in `engine/lib.js` adds the close-up start
