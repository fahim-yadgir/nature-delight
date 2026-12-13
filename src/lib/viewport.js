// Stable screen size.
// On phones window.innerHeight changes every time the address bar hides / shows.
// If we used it directly the logo and the pinned sections would jump while scrolling.
// So on touch screens we only update when the width changes (rotation) or the
// height changes a lot. On desktop it follows the window as normal.
let W = 0;
let H = 0;

function measure(force) {
  const touch = window.matchMedia("(hover: none)").matches;
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (force || !touch || w !== W || Math.abs(h - H) > 150) {
    W = w;
    H = h;
  }
}

if (typeof window !== "undefined") {
  measure(true);
  window.addEventListener("resize", () => measure(false));
}

/** p% of the screen height, in px (getVH() = full height) */
export const getVH = (p = 100) => ((H || window.innerHeight) * p) / 100;
/** p% of the screen width, in px */
export const getVW = (p = 100) => ((W || window.innerWidth) * p) / 100;
/** true on phones / small tablets (same breakpoint as the CSS) */
export const isMobile = () => window.matchMedia("(max-width: 860px)").matches;