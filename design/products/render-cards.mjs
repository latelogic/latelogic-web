// Renders the three product feature cards (450x514 CSS, saved at 2x) from design/products/.
// card-<name>.png is the full preview; card-<name>-fg.png is the transparent phone + sticker layer the site uses
// over its animated petals (petal colours and geometry must match components/ui/ProductCard.tsx).
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
const ROOT = '/Users/abhi/Desktop/latelogic-web';
const D = path.join(ROOT, 'design/products');
const cards = {
  flightpoints: {
    light: '#d6e3ff', ring: '#4f7dff', screen: 'flightpoints-screen-clean.png', statusBg: '#0a5afe', statusFg: '#fff',
    sticker: `<div class="notif-stack"><div class="notif ghost"></div><div class="notif">
      <div class="app"><img src="https://flightpoints.com/favicon-512x512.png"><span class="badge">2</span></div>
      <div><b>Award Seat Found: LAX → JFK</b><p>A new award seat just opened on your tracked route.</p></div></div></div>`,
    stickerStyle: 'left:178px;top:352px;width:262px;rotate:6deg',
  },
  roompoints: {
    light: '#ffdfe0', ring: '#ff6f74', screen: 'roompoints-screen.png', statusBg: '#fff', statusFg: '#111',
    sticker: `<img class="shot" src="roompoints-sticker.png">`,
    stickerStyle: 'left:244px;top:292px;width:170px;rotate:7deg',
  },
  seatmap: {
    light: '#ffe9b8', ring: '#ffb429', screen: 'seatmap-screen.png', statusBg: '#fff', statusFg: '#111',
    sticker: `<img class="shot" src="seatmap-sticker.png">`,
    stickerStyle: 'left:228px;top:322px;width:200px;rotate:7deg',
  },
};
function flower(cx, cy, ringR, n, petalR, coreR, fill, rot = 0) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${coreR}" fill="${fill}"/>`;
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + rot; s += `<circle cx="${(cx + Math.cos(a) * ringR).toFixed(1)}" cy="${(cy + Math.sin(a) * ringR).toFixed(1)}" r="${petalR}" fill="${fill}"/>`; }
  return s;
}
const status = fg => `<div class="time">9:41</div><div class="icons">
  <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1" fill="${fg}"/><rect x="4.5" y="5" width="3" height="6" rx="1" fill="${fg}"/><rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="${fg}"/><rect x="13.5" y="0" width="3" height="11" rx="1" fill="${fg}"/></svg>
  <svg width="15" height="11" viewBox="0 0 15 11"><path d="M7.5 2.2c2.1 0 4 .8 5.5 2.1l1-1A9.2 9.2 0 0 0 7.5.8 9.2 9.2 0 0 0 1 3.3l1 1a7.8 7.8 0 0 1 5.5-2.1Zm0 3c1.3 0 2.5.5 3.4 1.3l1-1a6.3 6.3 0 0 0-8.8 0l1 1c.9-.8 2.1-1.3 3.4-1.3Zm0 3c.5 0 1 .2 1.3.5L7.5 10 6.2 8.7c.3-.3.8-.5 1.3-.5Z" fill="${fg}"/></svg>
  <svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="${fg}" stroke-opacity=".4"/><rect x="2" y="2" width="18" height="8" rx="2" fill="${fg}"/><rect x="23" y="4" width="1.5" height="4" rx=".75" fill="${fg}" fill-opacity=".4"/></svg></div>`;
const css = `
*{box-sizing:border-box;margin:0;padding:0} body{background:transparent;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter",sans-serif}
.card{position:relative;width:450px;height:514px;overflow:hidden;background:var(--light)}
.petals{position:absolute;inset:0}
.phone{position:absolute;left:90px;top:44px;width:270px;height:600px;border-radius:46px;background:#121214;padding:8px;
  box-shadow:inset 0 0 0 1.5px #3a3a3e, inset 0 0 0 3px #121214, 0 24px 50px rgba(0,0,0,.16)}
.phone .btn{position:absolute;width:3px;border-radius:2px;background:#1c1c1f}
.screen{position:relative;width:100%;height:100%;border-radius:38px;overflow:hidden;background:#fff}
.status{height:34px;display:flex;align-items:center;justify-content:space-between;padding:4px 22px 0 28px;font-weight:600;font-size:13.5px;letter-spacing:-.2px}
.status .icons{display:flex;gap:5px;align-items:center}
.screen img.ui{display:block;width:100%;height:auto}
.island{position:absolute;top:10px;left:50%;width:82px;height:24px;margin-left:-41px;border-radius:14px;background:#000}
.sticker{position:absolute;transform-origin:center}
.sticker .shot{display:block;width:100%;height:auto;border-radius:18px;box-shadow:0 16px 34px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.05)}
.notif-stack{position:relative}
.notif{position:relative;display:flex;gap:11px;align-items:center;background:#fff;border-radius:20px;padding:13px 14px;box-shadow:0 16px 34px rgba(13,40,120,.18),0 0 0 1px rgba(0,0,0,.04)}
.notif.ghost{position:absolute;left:12px;right:12px;top:12px;height:100%;opacity:.75;transform:translateY(10px) scale(.96)}
.notif .app{position:relative;flex:none;width:44px;height:44px}
.notif .app img{width:44px;height:44px;border-radius:12px;display:block}
.notif .badge{position:absolute;top:-6px;right:-6px;min-width:19px;height:19px;border-radius:10px;background:#ff3b30;color:#fff;font:700 11px/19px -apple-system,Inter,sans-serif;text-align:center;box-shadow:0 0 0 2px #fff}
.notif b{display:block;white-space:nowrap;font:700 12.5px/1.25 -apple-system,Inter,sans-serif;color:#0b1220;letter-spacing:-.1px}
.notif p{font:400 11.5px/1.35 -apple-system,Inter,sans-serif;color:#5b6475;margin-top:2px}`;
const b = await chromium.launch({ channel: 'chrome' });
const page = await b.newPage({ viewport: { width: 600, height: 700 }, deviceScaleFactor: 2 });
for (const [name, c] of Object.entries(cards)) {
  const svg = `<svg class="petals" viewBox="0 0 450 514">${flower(225, 257, 238, 9, 92, 236, c.ring, 0.2)}${flower(225, 257, 196, 9, 78, 200, c.light, 0.55)}</svg>`;
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
  <div class="card" style="--light:${c.light}">${svg}
    <div class="phone"><span class="btn" style="left:-3px;top:110px;height:26px"></span><span class="btn" style="left:-3px;top:150px;height:46px"></span><span class="btn" style="left:-3px;top:206px;height:46px"></span><span class="btn" style="right:-3px;top:170px;height:72px"></span>
      <div class="screen"><div class="status" style="background:${c.statusBg};color:${c.statusFg}">${status(c.statusFg)}</div><img class="ui" src="${c.screen}"><div class="island"></div></div></div>
    <div class="sticker" style="${c.stickerStyle}">${c.sticker}</div>
  </div></body></html>`;
  const file = path.join(D, `.card-${name}.html`);
  fs.writeFileSync(file, html);
  await page.goto('file://' + file, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.locator('.card').screenshot({ path: path.join(D, `card-${name}.png`) });
  // Foreground only (phone + sticker, transparent): the site draws the petals live and animates them.
  await page.addStyleTag({ content: '.card{background:transparent!important}.petals{display:none!important}html,body{background:transparent!important}' });
  await page.locator('.card').screenshot({ path: path.join(D, `card-${name}-fg.png`), omitBackground: true });
  console.log('rendered', name);
}
await b.close();
