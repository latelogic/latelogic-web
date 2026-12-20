// Renders the three product screens the hero phone slides between (components/ui/HeroPhone.tsx).
// Each source screenshot in design/products/ is drawn 316 CSS px wide (the phone's screen width) and
// saved at 2x, so Chrome also converts the Display P3 Flightpoints screenshot to sRGB.
// Run with Playwright (system Chrome): node design/hero/render-phone.mjs
// then: python3 design/hero/make-frame.py (only if the frame changes) and the WebP step it prints.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = '/Users/abhi/Desktop/latelogic-web';
const SRC = path.join(ROOT, 'design/products');
const OUT = path.join(ROOT, 'design/hero/screens');
const screens = {
  flightpoints: 'flightpoints-screen-clean.png',
  roompoints: 'roompoints-screen.png',
  seatmap: 'seatmap-screen.png',
};
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
const page = await b.newPage({ viewport: { width: 400, height: 900 }, deviceScaleFactor: 2 });
for (const [name, file] of Object.entries(screens)) {
  const html = path.join(OUT, `.${name}.html`);
  fs.writeFileSync(html, `<!doctype html><style>*{margin:0}img{display:block;width:316px}</style><img src="file://${path.join(SRC, file)}">`);
  await page.goto('file://' + html, { waitUntil: 'load' });
  await page.waitForFunction(() => document.images[0].complete && document.images[0].naturalWidth > 0);
  const h = await page.evaluate(() => document.images[0].getBoundingClientRect().height);
  await page.locator('img').screenshot({ path: path.join(OUT, `${name}.png`) });
  console.log(name, '316 x', h.toFixed(1));
}
await b.close();
console.log('then: python3 -c "from PIL import Image\\nfor n in [\'flightpoints\',\'roompoints\',\'seatmap\']: Image.open(f\'design/hero/screens/{n}.png\').save(f\'public/images/hero/screen-{n}.webp\', quality=86, method=6)"');
