"use client";
/* ------------------------------------------------------------------
   SECTION 1 – HERO (opening screen)

   The logo itself is drawn by <Badge />. Here we have:
     - soft moving light (aurora) + glow behind the logo
     - big outline "PURE AS / NATURE" text, ripples and floating milk drops
     - a small location pill at the top
     - two glass fact cards left / right of the logo (big screens only)
     - an interactive product strip at the bottom (below the logo, never hidden)
------------------------------------------------------------------- */
import { useRef, useEffect, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { scrollTo } from "@/lib/scroll";
import { makeDrops } from "@/lib/drops";

const drops = makeDrops(20);

/* EDIT HERE: the chips in the product strip.
   color = dot / highlight colour, cap = line shown under the strip */
const showcase = [
  { name: "Milk",         color: "#1b8fd6", cap: "Pouches from 200 ml up to 6 litres" },
  { name: "Dahi",         color: "#7b5cc4", cap: "200 g packs up to 15 kg buckets" },
  { name: "Ghee",         color: "#d9a400", cap: "200 ml jars up to 15 kg packs" },
  { name: "Paneer",       color: "#e8833a", cap: "100 g packs up to 10 kg" },
  { name: "Butter",       color: "#c9771a", cap: "Bulk 20 kg and 25 kg packs" },
  { name: "Milk Powders", color: "#2f9e9a", cap: "Skimmed, whole milk and whitener in 25 kg bags" },
];

export default function Hero() {
  const root = useRef(null);
  const dropLayer = useRef(null);
  const strip = useRef(null);
  const stripBg = useRef(null);
  const chips = useRef([]);
  const paused = useRef(false);
  const first = useRef(true);
  const [active, setActive] = useState(0);

  /* ---------- intro + scroll animations ---------- */
  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const scrollTrigger = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      const early = { trigger: root.current, start: "top top", end: "45% top", scrub: true };

      // --- scroll: ghost words slide apart, drops drift up, the UI fades away
      gsap.to(".l1", { xPercent: -14, ease: "none", scrollTrigger });
      gsap.to(".l2", { xPercent: 14, ease: "none", scrollTrigger });
      gsap.to(".hero-bottom", { y: -60, opacity: 0, ease: "none", scrollTrigger: early });
      gsap.to(".hero-top", { y: -40, opacity: 0, ease: "none", scrollTrigger: early });
      gsap.to(".hero-side.l", { x: -70, opacity: 0, ease: "none", scrollTrigger: early });
      gsap.to(".hero-side.r", { x: 70, opacity: 0, ease: "none", scrollTrigger: early });
      gsap.utils.toArray(".drop").forEach((d, i) => {
        gsap.to(d, { yPercent: -260 * drops[i].speed, ease: "none", scrollTrigger });
      });

      if (reduce) return;

      // --- intro (these target the INNER elements, so they never fight the scroll tweens above)
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".ghost span", { yPercent: 40, opacity: 0, duration: 1.4, ease: "power4.out", stagger: 0.12 }, 0.1)
        .from(".hero-glow", { scale: 0.6, opacity: 0, duration: 1.8, ease: "expo.out" }, 0.1)
        .from(".hero-top .pill", { y: -20, opacity: 0, duration: 0.9 }, 0.9)
        .from(".side-card.l", { x: -50, opacity: 0, duration: 1 }, 1.1)
        .from(".side-card.r", { x: 50, opacity: 0, duration: 1 }, 1.2)
        .from(".strip", { y: 40, opacity: 0, scale: 0.92, duration: 1 }, 1.2)
        .from(".chip", { y: 14, opacity: 0, duration: 0.6, stagger: 0.07 }, 1.4)
        .from(".hero-cap", { opacity: 0, duration: 0.8 }, 1.9)
        .from(".scroll-cue", { opacity: 0, x: -20, duration: 0.8 }, 2);

      // --- drops gently float
      gsap.utils.toArray(".drop").forEach((d) => {
        if (d.offsetParent === null) return; // hidden on phones -> don't animate
        gsap.to(d, {
          y: gsap.utils.random(-22, 22), x: gsap.utils.random(-10, 10),
          duration: gsap.utils.random(2.6, 5), ease: "sine.inOut",
          yoyo: true, repeat: -1, delay: gsap.utils.random(0, 2),
        });
      });
    },
    { scope: root }
  );

  /* ---------- product strip: highlight slides to the active chip ---------- */
  const moveHighlight = (instant) => {
    const chip = chips.current[active];
    if (!chip || !stripBg.current) return;
    gsap.to(stripBg.current, {
      x: chip.offsetLeft,
      y: chip.offsetTop,
      width: chip.offsetWidth,
      height: chip.offsetHeight,
      backgroundColor: showcase[active].color,
      duration: instant || prefersReducedMotion() ? 0 : 0.55,
      ease: "power3.out",
      overwrite: true,
    });
  };

  useEffect(() => {
    moveHighlight(first.current);
    first.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // keep the highlight correct when the window is resized or the fonts finish loading
  useEffect(() => {
    const fix = () => moveHighlight(true);
    window.addEventListener("resize", fix);
    document.fonts?.ready.then(fix);
    return () => window.removeEventListener("resize", fix);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // auto-cycle through the products (pauses while the mouse is over the strip)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % showcase.length);
    }, 2300);
    return () => clearInterval(id);
  }, []);

  /* ---------- drops layer follows the mouse a little ---------- */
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

  const cur = showcase[active];

  return (
    <section id="hero" className="sec hero" ref={root}>
      {/* background light */}
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="hero-glow" aria-hidden="true" />

      <div className="ghost" aria-hidden="true">
        <span className="l1">PURE AS</span>
        <span className="l2">NATURE</span>
      </div>

      <div className="ripples" aria-hidden="true"><i /><i /><i /></div>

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

      {/* top pill */}
      <div className="hero-top">
        <span className="pill"><i className="live" />Indapur · Pune · Since 2017</span>
      </div>

      {/* glass fact cards (hidden on small screens) */}
      <div className="hero-side l">
        <div className="side-card l"><b>2017</b><span>our journey began</span></div>
      </div>
      <div className="hero-side r">
        <div className="side-card r"><b>2.0M L</b><span>milk-processing capacity / day</span></div>
      </div>

      {/* product strip */}
      <div className="hero-bottom">
        <div
          className="strip"
          ref={strip}
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
        >
          <span className="strip-bg" ref={stripBg} />
          {showcase.map((p, i) => (
            <button
              key={p.name}
              type="button"
              ref={(el) => (chips.current[i] = el)}
              className={"chip" + (i === active ? " on" : "")}
              style={{ "--c": p.color }}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => scrollTo(document.getElementById("products"), 1.8)}
            >
              <i />
              {p.name}
            </button>
          ))}
        </div>
        <p className="hero-cap" key={active}>
          <b style={{ color: cur.color }}>{cur.name}</b> — {cur.cap}
        </p>
      </div>

      <span className="scroll-cue"><i />Scroll</span>
    </section>
  );
}