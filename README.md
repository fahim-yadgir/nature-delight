# Nature Delight – Next.js scroll website

Next.js (App Router) + React + GSAP ScrollTrigger + Lenis smooth scroll.
Plain JavaScript (no TypeScript), so it is easy to read.

## Run it

```bash
npm install
npm run dev        # open http://localhost:3000
```

Build for production:  `npm run build` then `npm start`

## Folder structure

```
nature-delight-next/
├── public/
│   └── assets/
│       ├── logo.png              <- the moving logo
│       └── products/             <- PUT NEW PRODUCT IMAGES HERE
│           ├── beverages/  condensed-dried/  fat-rich/  market-milk/  fermented/
└── src/
    ├── app/
    │   ├── layout.js             <- <html>, fonts, loads the CSS files
    │   └── page.js               <- the page = all sections in order
    ├── components/               <- one file per part of the page
    │   ├── Badge.jsx             <- the MOVING LOGO (scroll animation)
    │   ├── Hero.jsx              <- section 1: opening screen
    │   ├── About.jsx             <- section 2: story + product strip
    │   ├── Journey.jsx           <- section 3: pinned "farm to pack" steps
    │   ├── Products.jsx          <- section 4: pinned product switcher
    │   ├── Reach.jsx             <- section 5: numbers + certifications
    │   ├── Contact.jsx           <- section 6: call to action
    │   ├── Footer.jsx
    │   ├── Nav.jsx               <- top menu
    │   ├── ScrollProgress.jsx    <- thin progress bar on top
    │   ├── SmoothScroll.jsx      <- Lenis smooth scrolling
    │   ├── Wave.jsx              <- wavy edge between sections
    │   ├── Counter.jsx           <- number that counts up
    │   ├── PackArt.jsx           <- drawn placeholder pack (until you add photos)
    │   ├── Split.jsx             <- splits headings into words for the reveal
    │   └── Magnetic.jsx          <- buttons pulled toward the mouse
    ├── data/
    │   ├── content.js            <- ALL TEXT: steps, products, stats, contact
    │   └── badgePoses.js         <- WHERE THE LOGO SITS in each section
    ├── lib/                      <- small helpers (gsap setup, scroll, reveal, drops)
    └── styles/                   <- one CSS file per section
```

## How the logo moves from one section to the next

1. `Badge.jsx` draws ONE logo that is `position: fixed` – it never leaves the screen.
2. `data/badgePoses.js` lists a "pose" (x, y, size, rotation) for every section.
3. While you scroll from one section to the next, the logo glides from the previous pose
   to the next one. Scroll up = it glides back.
4. Extra effects on the logo (all in `Badge.jsx`, each one is commented):
   - **Lean / stretch / motion blur** – depends on how fast the logo is moving
   - **Ghost trail** – 3 blurred copies that lag behind when it moves fast
   - **Milk splash + light shine** – when it arrives in a new section
   - **Pulse** – when a step (Journey) or category (Products) changes
   - **3D tilt** – follows the mouse
5. **Contact page:** when the logo lands there it settles with a small bounce and then
   STOPS – no floating, no tilt, no trail. Scroll back up and it moves again.
   At the very end it scrolls away together with the page (so it never covers the footer).
6. `Badge` must stay LAST in `page.js`, so the pinned sections set up their scrolling first.

## How the Products section scrolls

Products are in 5 categories (`productCategories` in `data/content.js`):
Beverages · Condensed & Dried Milk Products · Fat Rich Dairy Products · Market Milk ·
Fermented & Coagulated Milk Products.

The screen is pinned and your scroll is shared over ALL products in order. While you are
inside one category, scrolling moves through THAT category's products (each with its own
image, pack sizes and text). When its last product is reached, the next category starts,
the background colour changes and the logo pulses. Clicking a name on the left jumps there.
To change how long it takes, edit `0.5` in `end: () => "+=" + ... * 0.5 * TOTAL` in `Products.jsx`.

## Common changes

| I want to…                         | Edit this file                         |
|------------------------------------|----------------------------------------|
| Change any text / pack sizes       | `src/data/content.js`                  |
| Add / remove a product in a category | `items: [...]` of that category in `content.js` |
| Change category colours            | `accent` and `tint` of the category in `content.js` |
| Add a product image                | put file in `public/assets/products/<category>/`, then set `image: "/assets/products/market-milk/lite-milk.png"` for that item in `content.js` |
| Hide the "add image" hints         | `SHOW_IMAGE_HINTS = false` in `content.js` |
| Move or resize the logo            | `src/data/badgePoses.js`               |
| Change logo effects                | `src/components/Badge.jsx`             |
| Change colours / spacing           | `src/styles/*.css`                     |
| Change a section's layout          | `src/components/<Section>.jsx`         |

## Notes
- Fonts (Fraunces + Inter) load from Google Fonts, so they need internet.
- All figures are company-reported (from the company profile PDF).
