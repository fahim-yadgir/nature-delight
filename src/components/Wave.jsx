"use client";
// Wavy edge placed at the top of a section. `fill` = that section's colour,
// so the wave blends the previous section into this one. The wave slowly flows sideways.
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

// 4 sine periods across 2880px, so moving it by 50% loops seamlessly
function buildPath() {
  let d = "M0,122 ";
  for (let x = 0; x <= 2880; x += 36) {
    const y = 62 + 24 * Math.sin((x / 720) * Math.PI * 2);
    d += `L${x},${y.toFixed(1)} `;
  }
  return d + "L2880,122 Z";
}
const PATH = buildPath();

export default function Wave({ fill, reverse = false }) {
  const svg = useRef(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      svg.current,
      { xPercent: reverse ? -50 : 0 },
      { xPercent: reverse ? 0 : -50, duration: 16, ease: "none", repeat: -1 }
    );
  });

  return (
    <div className="wave" aria-hidden="true">
      <svg ref={svg} viewBox="0 0 2880 122" preserveAspectRatio="none">
        <path d={PATH} fill={fill} />
      </svg>
    </div>
  );
}
