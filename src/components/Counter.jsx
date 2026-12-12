"use client";
// A number that counts up from 0 when it scrolls into view.
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export default function Counter({ to, decimals = 0 }) {
  const el = useRef(null);
  const format = (v) =>
    v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  useGSAP(() => {
    const state = { v: 0 };
    ScrollTrigger.create({
      trigger: el.current,
      start: "top 88%",
      once: true,
      onEnter: () =>
        gsap.to(state, {
          v: to,
          duration: 2.2,
          ease: "power2.out",
          onUpdate: () => (el.current.textContent = format(state.v)),
        }),
    });
  });

  return <span ref={el}>{format(0)}</span>;
}
