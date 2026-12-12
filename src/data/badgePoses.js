/* ------------------------------------------------------------------
   WHERE THE LOGO SITS IN EACH SECTION.
   This is the file to edit if you want to move / resize the logo.

   x, y        : offset from the screen centre (vw / vh = % of screen)
   scale       : size  (1 = normal)
   rotation    : tilt on the screen (degrees)
   rotationY   : 3D turn left / right (degrees)

   While you scroll from one section to the next, the logo smoothly
   blends from the previous pose to the next pose.
------------------------------------------------------------------- */

const vw = (p) => () => (window.innerWidth * p) / 100;
const vh = (p) => () => (window.innerHeight * p) / 100;

/* Big screens: logo moves left / right of the text */
export const desktopPoses = {
  hero:     { x: 0,       y: vh(2),   scale: 1,    rotation: -3, rotationY: 0 },
  about:    { x: vw(23),  y: 0,       scale: 0.64, rotation: 5,  rotationY: -14 },
  journey:  { x: vw(24),  y: 0,       scale: 0.56, rotation: -5, rotationY: 10 },
  products: { x: vw(37),  y: vh(-36), scale: 0.23, rotation: 0,  rotationY: 0 },
  reach:    { x: vw(-24), y: 0,       scale: 0.58, rotation: -6, rotationY: -12 },
  contact:  { x: 0,       y: vh(-15), scale: 0.85, rotation: 0,  rotationY: 0 },
};

/* Phones: logo stays at the top, text below it */
export const mobilePoses = {
  hero:     { x: 0,      y: 0,       scale: 1,    rotation: -3, rotationY: 0 },
  about:    { x: 0,      y: vh(-33), scale: 0.46, rotation: 4,  rotationY: -10 },
  journey:  { x: 0,      y: vh(-33), scale: 0.4,  rotation: -4, rotationY: 8 },
  products: { x: vw(30), y: vh(-40), scale: 0.26, rotation: 0,  rotationY: 0 },
  reach:    { x: 0,      y: vh(-38), scale: 0.36, rotation: 4,  rotationY: -8 },
  contact:  { x: 0,      y: vh(-17), scale: 0.78, rotation: 0,  rotationY: 0 },
};

/* Order of the sections on the page (ids must match the section ids) */
export const poseOrder = ["hero", "about", "journey", "products", "reach", "contact"];
