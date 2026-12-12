"use client";
// SECTION 1 – the big opening screen. The logo itself is drawn by <Badge />.
// Here we only have: big ghost text, floating milk drops and the scroll hint.
import { useRef, useEffect } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { makeDrops } from "@/lib/drops";

const drops = makeDrops(20);

export default function Hero() {
  const root = useRef(null);
  const dropLayer = useRef(null);

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const scrollTrigger = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };

      // --- scroll: the two ghost words slide apart, drops drift up, hint fades
      gsap.to(".l1", { xPercent: -14, ease: "none", scrollTrigger });
      gsap.to(".l2", { xPercent: 14, ease: "none", scrollTrigger });
      gsap.to(".hero-copy", {
        y: -70, opacity: 0, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "55% top", scrub: true },
      });
      gsap.utils.toArray(".drop").forEach((d, i) => {
        gsap.to(d, { yPercent: -260 * drops[i].speed, ease: "none", scrollTrigger });
      });

      if (reduce) return;

      // --- intro animation
      gsap.from(".ghost span", { yPercent: 40, opacity: 0, duration: 1.4, ease: "power4.out", stagger: 0.12, delay: 0.1 });
      gsap.from(".hero-copy > *", { y: 24, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 1 });

      // --- drops gently float
      gsap.utils.toArray(".drop").forEach((d) => {
        gsap.to(d, {
          y: gsap.utils.random(-22, 22), x: gsap.utils.random(-10, 10),
          duration: gsap.utils.random(2.6, 5), ease: "sine.inOut",
          yoyo: true, repeat: -1, delay: gsap.utils.random(0, 2),
        });
      });
    },
    { scope: root }
  );

  // drops layer follows the mouse a little (opposite direction = depth)
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(hover:hover)").matches) return;
    const qx = gsap.quickTo(dropLayer.current, "x", { duration: 1.2, ease: "power3" });
    const qy = gsap.quickTo(dropLayer.current, "y", { duration: 1.2, ease: "power3" });
    const move = (e) => {
      qx((e.clientX / window.innerWidth - 0.5) * -26);
      qy((e.clientY / window.innerHeight - 0.5) * -18);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <section id="hero" className="sec hero" ref={root}>
      <div className="ghost" aria-hidden="true">
        <span className="l1">PURE AS</span>
        <span className="l2">NATURE</span>
      </div>

      <div className="ripples" aria-hidden="true">
        <i /><i /><i />
      </div>

      <div className="drops" aria-hidden="true" ref={dropLayer}>
        {drops.map((d, i) => (
          <i
            key={i}
            className="drop"
            style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.size, height: d.size, opacity: d.opacity }}
          />
        ))}
      </div>

      <h1 className="sr-only">Nature Delight – Pure as Nature</h1>

      <div className="hero-copy">
        <p>Milk · Dahi · Ghee · Paneer · Butter · Milk Powders</p>
        <span className="scroll-cue">
          <i />
          Scroll
        </span>
      </div>
    </section>
  );
}
