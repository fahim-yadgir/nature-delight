/* ------------------------------------------------------------------
   WHERE THE LOGO SITS IN EACH SECTION.
   This is the file to edit if you want to move / resize the logo.

   x, y        : offset from the screen centre (vw / vh = % of screen)
   scale       : size  (1 = normal)
   rotation    : tilt on the screen (degrees)
   rotationY   : 3D turn left / right (degrees)
   ease        : (optional) how the move between sections feels

   While you scroll from one section to the next, the logo smoothly
   blends from the previous pose to the next pose.

   PHONES: the logo "docks" as a small mark at the LEFT of the top bar
   in the sections with long text (About, Products, Reach). That way it can
   never cover a word while the text scrolls underneath.
------------------------------------------------------------------- */
import { getVH, getVW } from "@/lib/viewport";

const vw = (p) => () => getVW(p);
const vh = (p) => () => getVH(p);
// the small logo sits at the LEFT of the 60px phone top bar
// (the brand text hides while it is docked, see Nav.jsx)
const dock = () => -getVH() / 2 + 31;
const dockX = () => {
  const badgeW = Math.min(getVW() * 0.72, 340, getVH() * 0.46); // same size rule as the CSS
  return -getVW() / 2 + 14 + (badgeW * 0.27) / 2;
};

/* Big screens: logo moves left / right of the text */
export const desktopPoses = {
  hero:     { x: 0,       y: vh(-6),  scale: 1,    rotation: -3, rotationY: 0 },
  about:    { x: vw(23),  y: 0,       scale: 0.64, rotation: 5,  rotationY: -14 },
  journey:  { x: vw(24),  y: 0,       scale: 0.56, rotation: -5, rotationY: 10 },
  products: { x: vw(37),  y: vh(-36), scale: 0.23, rotation: 0,  rotationY: 0 },
  reach:    { x: vw(-24), y: 0,       scale: 0.58, rotation: -6, rotationY: -12 },
  contact:  { x: 0,       y: vh(-15), scale: 0.85, rotation: 0,  rotationY: 0 },
};

/* Phones */
export const mobilePoses = {
  hero:     { x: 0,     y: 0,       scale: 1,    rotation: -3, rotationY: 0 },
  about:    { x: dockX, y: dock,    scale: 0.27, rotation: 0,  rotationY: 0 },
  journey:  { x: 0,     y: vh(-31), scale: 0.42, rotation: -4, rotationY: 8 },
  products: { x: dockX, y: dock,    scale: 0.27, rotation: 0,  rotationY: 0 },
  reach:    { x: dockX, y: dock,    scale: 0.27, rotation: 0,  rotationY: 0 },
  // ease "power4.in": the logo waits in the bar and only flies down at the very end,
  // so it does not drift over the last lines of the Reach section
  contact:  { x: 0,     y: vh(-19), scale: 0.78, rotation: 0,  rotationY: 0, ease: "power4.in" },
};

/* Order of the sections on the page (ids must match the section ids) */
export const poseOrder = ["hero", "about", "journey", "products", "reach", "contact"];