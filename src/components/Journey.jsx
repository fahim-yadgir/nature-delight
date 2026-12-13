"use client";
// SECTION 3 – "From farm to pack". The screen is PINNED (stays still) while
// you scroll through the steps. We tell the logo ring how far we are using
// the CSS variable --journey-progress (see Badge + base.css).
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { steps } from "@/data/content";
import { getVH, isMobile } from "@/lib/viewport";
import Wave from "./Wave";

const pad = (n) => String(n + 1).padStart(2, "0");

export default function Journey() {
  const root = useRef(null);
  const pin = useRef(null);
  const stepBox = useRef(null);
  const milkFill = useRef(null);
  const lastStep = useRef(0);
  const [current, setCurrent] = useState(0);

  // 1) pin the section and work out which step we are on
  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: pin.current,
        start: "top top",
        // scroll length (a little shorter on phones)
        end: () => "+=" + Math.round(getVH() * (isMobile() ? 0.65 : 0.8) * steps.length),
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress; // 0 → 1
          const step = Math.min(steps.length - 1, Math.floor(p * steps.length));
          if (step !== lastStep.current) {
            lastStep.current = step;
            // make the logo pulse + splash every time the step changes
            window.dispatchEvent(new CustomEvent("badge:pulse", { detail: { burst: true, strength: 0.6 } }));
          }
          setCurrent(step);
          document.documentElement.style.setProperty("--journey-progress", p);
          milkFill.current.style.transform = `scaleX(${p})`;
        },
      });
      return () => document.documentElement.style.setProperty("--journey-progress", 0);
    },
    { scope: root }
  );

  // 2) animate the text every time the step changes
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(stepBox.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" });
    },
    { dependencies: [current], scope: root }
  );

  const s = steps[current];

  return (
    <section id="journey" className="sec journey" ref={root}>
      <Wave fill="#0a5a9e" reverse />
      <div className="pin" ref={pin}>
        <div className="wrap grid">
          <div className="copy">
            <p className="eyebrow">From farm to pack</p>
            <div className="step" ref={stepBox}>
              <span className="step-count">
                <b>{pad(current)}</b> / {pad(steps.length - 1)}
              </span>
              <div className="step-big">{s.big}</div>
              <p className="step-label">{s.label}</p>
              <h3>{s.name}</h3>
              <p className="step-text">{s.text}</p>
            </div>
            <ol className="dots">
              {steps.map((_, i) => (
                <li key={i} className={i === current ? "on" : ""} />
              ))}
            </ol>
          </div>
          <div className="badge-slot" />
        </div>
        <div className="milkbar"><span ref={milkFill} /></div>
        <p className="note">Company-reported process details and figures.</p>
      </div>
    </section>
  );
}