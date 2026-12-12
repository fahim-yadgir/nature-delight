"use client";
// A link / button that is gently pulled toward the mouse when you hover it.
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export default function Magnetic({ children, strength = 0.28, ...props }) {
  const el = useRef(null);
  const move = useRef({ x: null, y: null });

  useGSAP(() => {
    move.current.x = gsap.quickTo(el.current, "x", { duration: 0.5, ease: "power3" });
    move.current.y = gsap.quickTo(el.current, "y", { duration: 0.5, ease: "power3" });
  });

  const onMove = (e) => {
    if (prefersReducedMotion() || !move.current.x) return;
    const r = el.current.getBoundingClientRect();
    move.current.x((e.clientX - r.left - r.width / 2) * strength);
    move.current.y((e.clientY - r.top - r.height / 2) * strength);
  };
  const onLeave = () => {
    move.current.x?.(0);
    move.current.y?.(0);
  };

  return (
    <a ref={el} onPointerMove={onMove} onPointerLeave={onLeave} {...props}>
      {children}
    </a>
  );
}
