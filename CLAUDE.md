# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Arabic-first (RTL) link site with one main page and a QR page for Al Sharq, a shop in Souq Al-Muradiyya, Old Damascus. Plain HTML + CSS, little JS (`carousel.js`, `video.js`, and the Vercel Web Analytics snippet on both pages), no build step, no tests, no linter. Live at https://alsharq-damascus.vercel.app.

## Commands

- Preview locally: `python3 -m http.server 8765` in the repo root, then open http://localhost:8765/ (the QR page is `/qr.html` there, `/qr` live). Use a server, not `file://`: `index.html` references `/styles.css`, `/fonts/...` and `/assets/...` with root-absolute paths.
- Deploy: `git push origin main`. The Vercel project `alsharq-damascus` is connected to `Silicortex/alsharq-website`, and each push to `main` goes to production in seconds. There is no preview-branch workflow in use.
- Vercel work goes through the `vercel` CLI (logged in as the account that owns the team). The Vercel MCP connection cannot see this project (404/403), so don't rely on it.
- Rebuild the printed business card (needs Python deps): `pip install -r brand/tools/requirements.txt && python brand/tools/make_card.py "<WhatsApp>" "<mobile>" "<landline>"`. The mobile and landline call numbers are on the card and also on the website as `tel:` links. A second, one-face card (names beside the numbers) is built by `brand/tools/make_card_v2.py "<WhatsApp>" "<mobile>" "" "<WhatsApp name>" "<mobile name>"`; it shows no landline (the third argument is left empty on purpose), it leaves version 1 untouched, with `--background` builds the variant using the single image `brand/products/background/background-image.png` (left half), with `--mix` uses it across the whole card with the cutouts in front; by default it shows up to 3 product cutouts from `brand/products/cutouts/` (made with `brand/tools/make_cutouts.py`; originals stay git-ignored in `brand/products/originals/`), and shows the tagline «حيث تنتهي الحميدية… يبدأ الشرق». Run both scripts when a number changes.

## Update of 2026-12-26: products, QR page, business card (live)

Live since 2026-12-26 at the owner's word ("Yes, put it online"). A push goes live at once, so show him the finished page and push only after his clear yes.

- **Products** (`<section class="products">`, `carousel.js`): one photo in front, neighbours smaller and shaded, endless, swipe or arrows, groups الكل · نساء · رجال · أطفال (`data-g` = `w`, `m`, `k`; a button exists only while its group has a photo). **19 chosen photos, not all** (his word 2026-12-26: "You don't have to show them all … keep it light and performance"); the rest is behind the two buttons to Instagram and Facebook. A tap on the middle photo opens Omar's WhatsApp with that product's Facebook link in the text; a tap on a side photo brings it to the middle. Photos are 600 px square WebP in `assets/products/`, loaded only when they come near. No other maker's label on any photo.
- **The carousel moves by itself** (his wish 2026-12-26): one photo every 4 seconds, slowly, only while it is on the screen. It stops when a visitor swipes, taps or uses the arrows; choosing a group starts it again; a mouse on it pauses it. On slow internet it waits until the next photo has loaded; it stays still with the phone's data saver or reduced motion on.
- **Another photo:** add `assets/products/NN.webp` (600 x 600) and one `<li>` like the others. The chosen list and the script that makes the files: `website-ideas/whole-website/photos-chosen.json`, `make_photos.py` in the video studio project.
- **QR page** `/qr` (`qr.html`, `qr.css`, `assets/qr/`): five codes (website, Instagram, Facebook, WhatsApp عمر قطرميز, WhatsApp يوسف قطرميز), download (A4 PDF) and print. Never make a top-level folder `qr/`: it would clash with the page's address. «يوسف قطرميز وأولاده» stands in Readex Pro, never Reem Kufi (its last «ه» reads like «ل»). The corner squares of the codes stay straight: rounded ones could not be read. **Working comes before design** (his words): if a designed code fails on a real phone, use the simple black ones (`website-ideas/qr/plain/`, sheet `2026-12-26-qr-sheet-A4-simple.pdf`). His phone test is still open. The codes hold the plain addresses, so a printed code dies if its address changes: keep `alsharq-damascus.vercel.app` working and do not rename the Instagram or Facebook account without a new sheet.
- **Business card** (his wish 2026-12-26): «بطاقة المحل · Download card» at the end of the page gives `assets/al-sharq-card.jpg`, made from `brand/print/v2/alsharq-business-card-v2-mix-preview.png`. No QR code for the card (decided). When the card changes, make this picture again.
- **Video button** «شاهد الطريق إلى المحل» (on since 2027-01-01, when the reel came out): under the map button. A tap opens the video on the page (`video.js`, `assets/video/way.mp4`, 5.3 MB, loaded only on the tap, so the page stays light); below it are the ways to the reel on Instagram (the button's `href`) and Facebook (its `data-fb`). Without JavaScript the button opens Instagram. For a new video: replace `assets/video/way.mp4` and `cover.jpg` and both links in `index.html`.
- **No syncing with Instagram** (the owner's decision 2026-12-26): the chosen photos stay fixed, no login, no token. His reason: in Syria people open a website only for a short time and often on slow internet, so the page must stay light. Do not propose it again; change photos by hand when he asks.
- The word **الأقمشة / fabrics stays** (sold on demand). **Maker line** «تصميم وتطوير Silicortex · Mohamad Katramez» stays in the footer of every page and on the printed sheet (his wish: always).

## Architecture

- `index.html` is the main page: `<head>` meta, JSON-LD, the five buttons, products, address, the ways to the QR page and the card. `qr.html` with `qr.css` is the QR page and the printed A4 sheet. `styles.css` holds all styling and animation. `vercel.json` sets clean URLs and cache headers for `/assets/` and `/fonts/`.
- Fonts are self-hosted in `fonts/` (Reem Kufi for display, Readex Pro for text) and preloaded in `<head>`. Brand colours live as CSS variables in `:root` (teal `#1F6A70`, basalt, stone, apricot).
- `brand/` (logos, QR, print files, fonts, `tools/make_card.py`) lives in GitHub but is **excluded from the deployed site by `.vercelignore`**. `/brand/...` must return 404 live. Don't link to it from the page.
- `.vercel/` and `.env*` are git-ignored; they exist locally from `vercel link`.

## Data that is duplicated and must stay in sync

When any of these change, update every location, then push:

- **Call numbers** (mobile `0933 917 095`, landline `011 226 3552`): the `tel:` links in `.info .calls` and the `telephone` array in the JSON-LD (international form `+963…`), plus `brand/README.md` and both cards (v1 `make_card.py`, v2 `make_card_v2.py`).
- **Phone/WhatsApp**: the `wa.me/<digits>?text=...` href (keep the `?text=` part) and `"telephone": "+<digits>"` in the JSON-LD in `index.html`, plus `README.md` (the table of editable values), `brand/README.md`, and the card (`make_card.py "<number>"`, which regenerates the PDF, back SVG and previews in `brand/print/v1/`).
- **Instagram/Facebook handle** (`alsharq.damascus`): the two button hrefs and `sameAs` in the JSON-LD, plus `brand/README.md`. `HANDLE` and `URL` are hard-coded constants in `brand/tools/make_card.py` (the QR encodes `URL`), so edit them there and rebuild the card.
- **Domain** (`alsharq-damascus.vercel.app`): canonical, `og:url`, `og:image`, and the JSON-LD `url`, `logo` and `image`. Also in `README.md`, `brand/README.md` and `make_card.py` (the QR).
- **Map coordinates** `33.511363, 36.305078`: the Google Maps button href (`lat%2Clng`) and JSON-LD `geo` and `hasMap`. Shop door, Plus Code `G864+G2W`; the visible Plus Code text in `.info .plus` must match.

## Listings (keep in sync with the site)

Shop details also live outside this repo; when the phone, hours or address change, update these too:

- Facebook https://www.facebook.com/alsharq.damascus and Instagram https://www.instagram.com/alsharq.damascus/
- WhatsApp Business: +963 938 695 132
- Opening hours: daily 09:00–21:00 (visible text in `index.html` and JSON-LD `openingHoursSpecification`)
- OpenStreetMap: https://www.openstreetmap.org/node/14245692979
- Google Search Console: verified; keep the `google-site-verification` meta tag in `index.html`
- Google Business Profile: not possible yet (Google blocks Syrian listings); add when available
- Business cards: one folder per version under `brand/print/` (`v1/` two-face, printed; `v2/` one-face with names), rebuilt with `brand/tools/make_card.py` and `make_card_v2.py`. A new design goes in a new `vN/` folder and script; never overwrite an older version

## Gotchas

- Keep all Arabic text, the English line under it, and the `lang="en" dir="ltr"` attributes on English spans. The page is `dir="rtl"`, so "start" means right.
- The sunburst and grain are decorative pseudo-elements. The grain (`body::after`) is deliberately `position: absolute` and limited to the hero, not `fixed`, so scrolling stays cheap on old phones. Keep it that way.
- Overflow: `html` must use `overflow-x: clip` only (a full `overflow: clip` on the root becomes `hidden` for the viewport and blocks scrolling on phones). `body` uses `overflow: clip`, which stops the 780-900px sunburst from shifting the page sideways in RTL and from adding a vertical scrollbar.
- On desktop (min-width 900px) the page is a viewport-height grid: at 100% zoom everything down to the address must fit the first screen, down to about 1280x600; the products come below it. Sizes use `vh`/`clamp()` and there is a `max-height: 760px` block for short laptops. After layout changes, check that the bottom of `.info` is above `innerHeight` at 1280x600, 1366x650 and 1920x950. On phones the page scrolls normally.
- The four button icons are the services' own logos (Simple Icons paths, CC0) on colour tiles: WhatsApp `#25D366`, Instagram gradient, Facebook `#1877F2`, Google Maps `#EA4335`. WhatsApp's card is marked by an apricot ring and edge, not an apricot background.
- Small text must stay full-strength stone on teal (no `opacity` on `.tagline-en` or `.footer p`).
- The repo is **public** because Vercel's Hobby plan cannot connect a private organization repo. Per-deployment `*.vercel.app` URLs sit behind Vercel login (302). Only the production alias is public, which is intended.
- Verify a deploy with `curl -s -o /dev/null -w '%{http_code}'` against `/`, `/styles.css`, `/qr`, `/qr.css`, `/carousel.js`, `/video.js`, `/assets/video/way.mp4`, `/assets/products/01.webp`, `/assets/qr/al-sharq-qr.pdf`, `/assets/al-sharq-card.jpg`, both `/fonts/*.woff2` and the four other `/assets/*` files (all 200).
