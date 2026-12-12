// Scroll-reveal animations. Call revealAll(root) inside a useGSAP() callback.
//   .reveal        -> the whole element fades + slides up
//   .reveal-words  -> headings built with <Split>: words slide up one by one
import { gsap } from "@/lib/gsap";

export function revealAll(root) {
  if (!root) return;

  root.querySelectorAll(".reveal").forEach((el) => {
    gsap.from(el, {
      y: 44,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  root.querySelectorAll(".reveal-words").forEach((el) => {
    gsap.from(el.querySelectorAll(".wi"), {
      yPercent: 115,
      rotation: 4,
      duration: 1.1,
      ease: "power4.out",
      stagger: 0.07,
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });
}
