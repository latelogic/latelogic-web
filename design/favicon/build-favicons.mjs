// Builds the favicon set from design/favicon/sloth-icon.svg (hand-drawn vector of the app icon).
// Run with Playwright (system Chrome): node design/favicon/build-favicons.mjs, then
// python3 design/favicon/make-ico.py for favicon.ico.
//  public/icon.svg             tab icon: rounded lime square, sloth enlarged so it reads at 16px
//  public/icon-16/32/48.png    renders of icon.svg (fed into favicon.ico)
//  public/apple-touch-icon.png 180, opaque full-bleed square (iOS rounds the corners)
//  public/icon-192.png, icon-512.png           manifest "any"
//  public/icon-maskable-512.png                manifest "maskable", sloth inside the 80% safe zone
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = '/Users/abhi/Desktop/latelogic-web';
const src = fs.readFileSync(path.join(ROOT, 'design/favicon/sloth-icon.svg'), 'utf8');
const sloth = src.match(/<g id="sloth">[\s\S]*?<\/g>/)[0];
const svg = (inner, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">${bg}${inner}</svg>`;
const square = '<rect width="1024" height="1024" fill="#9AE93E"/>';
const rounded = '<rect width="1024" height="1024" rx="230" fill="#9AE93E"/>';
const scaled = (k) => `<g transform="translate(512 512) scale(${k}) translate(-512 -496)">${sloth}</g>`;

const tab = svg(scaled(1.3), rounded);
const full = svg(scaled(1), square);
const maskable = svg(scaled(0.88), square);
fs.writeFileSync(path.join(ROOT, 'public/icon.svg'), tab.replace(/\n\s*/g, '').replace(/<!--.*?-->/g, ''));

const b = await chromium.launch({ channel: 'chrome' });
async function render(markup, size, out) {
  const p = await b.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  await p.setContent(`<!doctype html><style>*{margin:0}html,body{background:transparent}img{display:block;width:${size}px;height:${size}px}</style><img src="data:image/svg+xml;base64,${Buffer.from(markup).toString('base64')}">`);
  await p.waitForFunction(() => document.images[0].complete);
  await p.locator('img').screenshot({ path: path.join(ROOT, out), omitBackground: true });
  await p.close();
}
for (const s of [16, 32, 48]) await render(tab, s, `design/favicon/icon-${s}.png`);
await render(full, 180, 'public/apple-touch-icon.png');
await render(full, 192, 'public/icon-192.png');
await render(full, 512, 'public/icon-512.png');
await render(maskable, 512, 'public/icon-maskable-512.png');
await b.close();
console.log('favicons rendered');
