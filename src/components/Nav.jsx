"use client";
// Floating navigation pill at the top. The link of the section you are in lights up.
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { scrollTo } from "@/lib/scroll";
import { navLinks } from "@/data/content";

const ids = [...navLinks.map((l) => l.id), "contact"];

export default function Nav() {
  const nav = useRef(null);
  const [active, setActive] = useState("");

  useGSAP(() => {
    if (!prefersReducedMotion()) {
      gsap.from(nav.current, { y: -60, opacity: 0, duration: 1, ease: "power3.out", delay: 0.6 });
    }

    // highlight the link of the section that is in the middle of the screen
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: "top 50%",
        end: "bottom 50%",
        refreshPriority: -1, // measure AFTER the pinned sections
        onToggle: (self) => self.isActive && setActive(id),
        onLeaveBack: () => id === ids[0] && setActive(""),
      });
    });
  });

  // smooth-scroll to a section instead of jumping
  const go = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) scrollTo(el, 1.6);
  };

  return (
    <header className="nav" ref={nav}>
      <a className="nav-brand" href="#hero" onClick={(e) => go(e, "hero")}>
        Nature Delight
      </a>
      <nav>
        {navLinks.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? "on" : ""} onClick={(e) => go(e, l.id)}>
            {l.label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={(e) => go(e, "contact")}>
          Contact
        </a>
      </nav>
    </header>
  );
}
