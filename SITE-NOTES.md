# It's Apple — store website

A fast, no-build website for **It's Apple** (Instagram: @its_apple_110), an electronics shop in Shaalan, Damascus.
Open `index.html` through a local server (see "Run it" below) or upload the whole folder to any static host.

## Pages (all linked; every card, tab, brand and chip opens its own page)
| Address | Page |
|---|---|
| `#/` | Home: paper-stack scroll hero → departments → best sellers → scooter comparison → offers → services → brands → Instagram |
| `#/shop` | All products, filter by brand, sort by price |
| `#/c/<department>` | Department page (scooters, audio, power, accessories, bags, home, creators) |
| `#/b/<brand>` | Brand page (anker, greenlion, levelo, xiaomi, jbl, dji, …) |
| `#/p/<product>` | Product page: photo, colour variants, quantity, specs, add to cart, order/ask on WhatsApp, share |
| `#/offers` | White Friday and best-seller deals |
| `#/scooter-finder` | 3-question scooter recommender |
| `#/cart`, `#/checkout`, `#/done` | Cart → delivery form (14 governorates, pick-up or delivery, payment method) → order sent as a WhatsApp message |
| `#/wishlist` | Favourites (saved on the device) |
| `#/service/<delivery, original, wholesale, pickup>` | Service pages. The wholesale page has a request form that goes to WhatsApp. |
| `#/branches`, `#/about`, `#/search/<words>` | Branches, about, search (Arabic/English, spelling-tolerant for أ/ا, ة/ه) |

The header switches between Arabic and English (RTL and LTR).

## Editing products, prices, phone
Everything is in **`js/data.js`**:
- `STORE.whatsapp`: the WhatsApp number orders go to. It's currently set to the number the shop posted for **wholesale** (0931483877), so confirm which number they want for retail orders.
- `STORE.sypRate`: 140 SYP per $1, taken from the shop's own post ($25 = 3,500 SYP). Update it when the rate changes.
- `PRODUCTS`: add or edit items. `price: null` shows "price on request". `syp:` sets a price in SYP. `variants` adds colour swatches that swap the photo.

## Where the content came from
Photos, names, prices and specs were taken from the shop's public Instagram posts and story highlights on 27 Nov 2026:
- bags carousel (25 Jul)
- Scooter / Onvo highlight
- Soundcore price list
- Green Lion offers
- Xiaomi deal
- A-Case straps
- bio (branches, Maps link, "wholesale & retail, shipping to all governorates")

Images are saved in `assets/img/` and the raw captures are in `assets/raw/`. Second pass (story highlights): JBL Flip Essential 2, JBL Wave 200TWS, JBL Tune headphones, DJI Osmo Mobile 7, DJI Mic Mini phone adapter, Boya Omic-D / BY-V1 / BY-V2, and Soundcore R50i NC ($31). Products still without a published photo (Harman Kardon, DJI wireless mics, HollyLand, Anker chargers, power banks and power stations, iPhone cases, SSD, massage guns) show paper-cut illustrations until the shop sends real photos.

**Prices can change.** The footer tells customers to confirm prices on WhatsApp.

## Design
- Colours come from the logo: periwinkle `#6C73D6`, indigo `#4E52C0`, pink `#EE6AB0`, orange `#F7882F`, purple `#9B5BC8` on paper white, with navy `#23256E` ink.
- Fonts: Baloo Bhaijaan 2 (rounded, like the logo wordmark) and IBM Plex Sans Arabic.
- Hero adapted from Ali's design library: *Ṭabaqāt, the Contour-Stack Headline* (`daily-originals/2026-11-03_2105_scroll-contour-stack-headline`). It reuses the library piece's sticky stage, lerped scroll, `seg()` phases, CSS-3D sheets and billboarded tabs.
- The sheets are the **real logo cut into its 7 paper layers** (`assets/img/logo-layers/l0–l6.png`, separated by colour; hidden parts are filled so each layer reads as a whole sheet). At rest the gap is 0, so the stack is the logo. Scrolling tilts it, fans the layers apart with a clickable department label on each (labels run outward and sit above the stack so they never cover the colours), then presses it back into the logo. Phones use smaller tilt, a wider fan and short labels.
- Only transform and opacity animate, and there's a reduced-motion fallback.
- **Intro splash** (`js/intro.js`, markup at the top of `index.html`, styles at the end of `css/style.css`). It plays every time the site is opened or refreshed, about 3.5 s:
  - the 7 logo layers slide in from their own side and stack into the logo (blue base first, leaf last);
  - "it's Apple" rises letter by letter, then the colour strip and the tagline;
  - the paper lifts off with orange, pink and blue sheets behind it.
  - Tapping or pressing any key skips it. If the logo images take more than 2.5 s to load, it skips itself.
  - Moving between pages inside the site doesn't replay it. To turn it off, delete the `<div class="intro">` block from `index.html`.

## Updating the live site
After editing any CSS or JS file, raise the `?v=5` number on its link in `index.html` (e.g. `?v=6`) so visitors' browsers load the new version instead of a cached one.

## Run it
```powershell
python -m http.server 5517
```
Then open http://localhost:5517

## Before going live
- Remove the `<meta name="robots" content="noindex, nofollow">` line in `index.html` so Google can list the site. It's there because the GitHub Pages copy is a preview for the owner.
- Confirm the retail WhatsApp number, opening hours and current prices with the owner.
- The name "It's Apple" and the apple-shaped logo use Apple's trademark. The owner should know this before publishing publicly.
- Higher-resolution product photos straight from the shop will look sharper than the Instagram captures.
