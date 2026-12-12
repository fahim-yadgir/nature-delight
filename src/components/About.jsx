"use client";
// SECTION 2 – company story, quick facts and the scrolling product strip.
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { revealAll } from "@/lib/reveal";
import { marqueeWords } from "@/data/content";
import Split from "./Split";
import Wave from "./Wave";

export default function About() {
  const root = useRef(null);
  useGSAP(
    () => {
      revealAll(root.current);
      if (prefersReducedMotion()) return;

      // The product strip drifts on its own, and speeds up / reverses with your scroll speed.
      const loop = gsap.to(".marquee-track", { xPercent: -50, duration: 34, ease: "none", repeat: -1 });
      let dir = 1;
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          if (Math.abs(v) > 20) dir = v > 0 ? 1 : -1;
          gsap.killTweensOf(loop);
          gsap
            .timeline()
            .to(loop, { timeScale: dir * (1 + Math.min(Math.abs(v) / 250, 7)), duration: 0.2 })
            .to(loop, { timeScale: dir, duration: 1.2, ease: "power2.out" }, "+=0.05");
        },
      });
    },
    { scope: root }
  );

  // the word list is shown twice so the loop has no gap
  const words = [...marqueeWords, ...marqueeWords];

  return (
    <section id="about" className="sec about" ref={root}>
      <Wave fill="#f4faff" />
      <div className="wrap grid">
        <div className="copy">
          <p className="eyebrow reveal">Since 2017 · Kalas, Indapur, Pune</p>
          <h2 className="reveal-words">
            <Split>Naturally</Split> <em><Split>good,</Split></em> <Split>every single day.</Split>
          </h2>
          <p className="lead reveal">
            Nature Delight Dairy began its journey in 2017 in the milk-producing belt of Maharashtra,
            close to the Pune–Hyderabad route. Milk procurement, quality testing, processing, packaging
            and distribution all happen under one roof.
          </p>
          <ul className="facts reveal">
            <li><b>150+</b><span>acre plant campus</span></li>
            <li><b>FSSC 22000</b><span>food-safety certified*</span></li>
            <li><b>Quality First</b><span>our guiding promise</span></li>
          </ul>
        </div>
        <div className="badge-slot" />
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {words.map((w, i) => (
            <span key={i}>{w}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
