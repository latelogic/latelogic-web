# latelogic-web

Landing page built with vinext (Next.js App Router on Vite) and Tailwind v4, deployed as a Cloudflare Worker. It is a section-by-section recreation of the reference design (abode.space), matched at 1440px to within a few pixels per section, with the reference's own breakpoints for tablet and phone.

## Run

```bash
pnpm install
pnpm dev            # http://localhost:5173
pnpm build && pnpm start --port 4173   # production preview
pnpm typecheck
```

Deploy (not done yet): `pnpm deploy:preview` or `pnpm deploy` (needs `pnpm exec cf auth login` first).

## Where things live

| What | File |
| --- | --- |
| Brand name, title, optional email, footer links and sign-off | `lib/site.ts` |
| All page copy, magnets, notifications, features, FAQ | `lib/content.ts` |
| Careers page (`/careers`, same type, colours, mascots and card style as the landing page): intro, roles and their card colours, apply links | `lib/careers.ts`, `app/careers/page.tsx`, `components/careers/RoleCard.tsx` |
| Sections (one file each) | `components/sections/` (`Hero`, `Bento` (hidden), `NotificationStack`, `Features`, `Faq`, `Footer`); the animated hero phone is `components/ui/HeroPhone.tsx` |
| Fonts, colours, animations | `app/globals.css` |
| Images | `public/images/` |

## Placeholders to replace before launch

- **Copy and brand:** the hero, FAQ, footer and site name/title now use latelogic's own copy (from latelogic.com: "late. but worth the wait", "Good things take time.") and real links (the three products, Careers, LinkedIn). There is no latelogic contact email yet; set `email` in `lib/site.ts` to show one in the footer. The footer wordmark is live text in the display font, so there are no logo images to replace.
- **Images:** every file in `public/images/` was screenshotted from the reference page as a stand-in. Replace each one with your own image at the same size; the components reference them by path. The sizes are listed below.
- **Careers:** the roles, hooks and intro in `lib/careers.ts` are drafts, and every apply link (and "Get in touch") is `#`. Confirm the open roles and set each `href`. Junior Designer and UI/UX Designer are marked `hidden: true`, so only Software Engineer shows; delete that line to list a role again.
- **FAQ:** rewritten for latelogic in `lib/content.ts`; product facts come from each product's site. Worth a read-through before launch.
- **Fonts:** the reference uses Hagrid (Zetafonts, paid). Dela Gothic One and Archivo Expanded (both free, OFL) stand in. To switch to a licensed Hagrid, put the woff2 files in `public/fonts/` and change the two `@font-face` blocks at the top of `app/globals.css`. Remove the `translate`, `-webkit-text-stroke` and `font-stretch` tweaks on `.font-display` and `.font-display-medium` (and the `font-stretch` overrides in `Faq.tsx` and `DownloadButton.tsx`), which are there only to make the stand-ins match Hagrid's size and position.

## Image sizes (display size; files are 2x)

| File | Shown at |
| --- | --- |
| `hero/phone-frame.webp` | 332 x 719, the light phone frame with a see-through screen, laid over the live screens by `components/ui/HeroPhone.tsx` (clipped to 390 tall on desktop; scaled to 228 wide and clipped to 350 on phones). Cut from `design/hero/phone-frame.png` by `python3 design/hero/make-frame.py`. |
| `hero/screen-flightpoints.webp`, `screen-roompoints.webp`, `screen-seatmap.webp` | 316 wide (525, 684, 684 tall). Real product screens from `design/products/`, rendered by `design/hero/render-phone.mjs`. The phone shows each for 5s: holds at the top, scrolls to the search UI (distances in `HeroPhone.tsx`, smaller on phones), then swipes to the next. Keyframes `hp-*` in `app/globals.css`; hover pauses, reduced motion shows Flightpoints still. |
| `hero/mascot-left.gif`, `hero/mascot-right.gif` | 232, 174 square. Sloth mascots (concept 2, made in ChatGPT, sources in `design/concepts/`). Each plays a one-time eye animation (sleepy, eyes open, blink); the green one then rests on its happy closed-eye face and the yellow one with eyes open. Rebuild with `python3 design/scripts/make_eye_gifs.py`, which also writes the `.webp` stills (each GIF's resting frame, shown when reduced motion is on and on the careers cards). Keep `durationMs` in `Hero.tsx` and `app/careers/page.tsx` equal to the GIF lengths it prints. |
| `cloud.webp` | 678 x 276 |
| `bento/magnets-illo.webp` | 96 x 97 |
| `bento/live-audio-icon.webp` | 36 x 36 |
| `bento/live-audio-card.webp` | 399 x 308 (rotated -12deg in CSS) |
| `bento/fun-*.webp` | 205 wide (pet: 416 wide), rotated in CSS |
| `bento/character-yellow.webp` | 150 x 150 |
| `features/flightpoints-fg.webp`, `roompoints-fg.webp`, `seatmap-fg.webp` | 450 x 514, transparent: the phone + tilted sticker only. The petal background is drawn and slowly animated by `components/ui/ProductCard.tsx` (colours in `lib/content.ts` → `card`). Sources in `design/products/`; re-render with `design/products/render-cards.mjs` (needs Playwright with Chrome), which also writes full previews `card-<name>.png`. |
| `footer/sloth-peek.webp` (582 x 428, cut flat at the body so it sits flush on the edge) | 230 wide on desktop (150 tablet, 120 phone), pinned to the footer's bottom-right edge (no hover motion). The peeking, waving sloth (option 3 of three made in ChatGPT, sheet in `design/footer-sloths/`), recoloured to the app icon's lime #9AE93E with near-black eye patches. Rebuild: `python3 design/footer-sloths/cutout.py && python3 design/footer-sloths/recolor.py`. |
| `careers/sloth-blue.webp`, `sloth-pink.webp` | 150 square on a role card (72 on phones). Hero sloth stills tinted to the role card's colours by `python3 design/careers/tint-sloths.py`; each role picks its image with `art.src` in `lib/careers.ts`. |
| `magnets/<name>.webp` | 44 x 44 circle (24 x 24 in the bento marquee, 48 x 48 in the notifications) |

## Favicon

Built from `design/favicon/sloth-icon.svg`, a hand-drawn vector of the sloth app icon (lime #9AE93E, near-black #1A1A1A, light grey #F2F2F2). Run `node design/favicon/build-favicons.mjs` (Playwright with Chrome), then `python3 design/favicon/make-ico.py`.

| File | Use |
| --- | --- |
| `favicon.ico` (16, 32, 48) | Older browsers, plus the automatic `/favicon.ico` request |
| `icon.svg` | Modern browser tabs: rounded lime square, sloth enlarged so it reads at 16px |
| `apple-touch-icon.png` (180) | iOS home screen; opaque square, iOS rounds the corners |
| `icon-192.png`, `icon-512.png` | Web app manifest, purpose "any" |
| `icon-maskable-512.png` | Web app manifest, purpose "maskable"; sloth inside the 80% safe zone |
| `manifest.webmanifest` | Name, colours and icons; linked from `app/layout.tsx` metadata |

## Notes

- `cloudflare.config.ts` has `compatibilityDate: "2026-12-04"` because the local workerd binary supports dates only up to then.
- `app/page.tsx` and `app/careers/page.tsx` export `dynamic = "force-static"`, so the build reports `/` and `/careers` as Static.
