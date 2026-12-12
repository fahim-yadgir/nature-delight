// Small helper so any component can scroll smoothly (uses Lenis when active).
let lenis = null;

export const setLenis = (instance) => {
  lenis = instance;
};

export function scrollTo(target, duration = 1.5) {
  if (lenis) {
    lenis.scrollTo(target, { duration });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}
