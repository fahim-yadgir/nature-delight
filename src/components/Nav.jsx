"use client";
/* ------------------------------------------------------------------
   NAVIGATION
   - Big screens: floating pill at the top, the link of the current section lights up.
   - Phones: a slim top bar (brand · Contact · menu button). The logo "docks"
     at the left of this bar (see badgePoses.js). The menu button opens a
     full-screen menu.
------------------------------------------------------------------- */
import { useRef, useState, useEffect } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { scrollTo } from "@/lib/scroll";
import { navLinks, company } from "@/data/content";

const ids = [...navLinks.map((l) => l.id), "contact"];
const allLinks = [...navLinks, { id: "contact", label: "Contact" }];

// circle that grows from the menu button (top-right corner)
const circle = (r) => `circle(${r}px at ${window.innerWidth - 36}px 30px)`;

export default function Nav() {
  const nav = useRef(null);
  const menu = useRef(null);
  const firstRun = useRef(true);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  /* ---------- intro + "which section am I in" ---------- */
  useGSAP(() => {
    if (!prefersReducedMotion()) {
      gsap.from(nav.current, { y: -60, opacity: 0, duration: 1, ease: "power3.out", delay: 0.6 });
    }
    // phones: hide the brand text once the logo has docked in the top bar
    const about = document.getElementById("about");
    if (about) {
      ScrollTrigger.create({
        trigger: about,
        start: "top 78%",
        end: () => ScrollTrigger.maxScroll(window) + 200, // stays on until the very end
        refreshPriority: -1,
        onToggle: (self) => nav.current && nav.current.classList.toggle("docked", self.isActive),
      });
    }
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

  /* ---------- open / close the phone menu ---------- */
  useGSAP(
    () => {
      const el = menu.current;
      if (!el) return;
      if (firstRun.current) {
        firstRun.current = false;
        return;
      }
      const reduce = prefersReducedMotion();
      const full = Math.hypot(window.innerWidth, window.innerHeight);
      if (open) {
        gsap.set(el, { display: "flex" });
        gsap.fromTo(el, { clipPath: circle(0) }, { clipPath: circle(full), duration: reduce ? 0 : 0.8, ease: "power3.inOut" });
        gsap.fromTo(".mlink", { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: reduce ? 0 : 0.7, stagger: 0.07, ease: "power3.out", delay: reduce ? 0 : 0.3 });
        gsap.fromTo(".minfo", { opacity: 0 }, { opacity: 1, duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.7 });
      } else {
        gsap.to(el, { clipPath: circle(0), duration: reduce ? 0 : 0.55, ease: "power3.inOut", onComplete: () => gsap.set(el, { display: "none" }) });
      }
    },
    { dependencies: [open] }
  );

  // freeze the page behind the menu, close with the Escape key
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // smooth-scroll to a section instead of jumping
  const go = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    if (open) {
      setOpen(false);
      setTimeout(() => scrollTo(el, 1.6), 450); // wait until the menu has closed
    } else {
      scrollTo(el, 1.6);
    }
  };

  return (
    <>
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
        <button
          type="button"
          className="burger"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          <i /><i /><i />
        </button>
      </header>

      {/* full-screen phone menu (outside the header so it can cover the whole screen) */}
      <div className="mnav" id="mobile-menu" ref={menu} aria-hidden={!open}>
        <button type="button" className="mclose" aria-label="Close menu" onClick={() => setOpen(false)}>
          <i /><i />
        </button>
        <nav className="mlinks">
          {allLinks.map((l, k) => (
            <a key={l.id} className="mlink" href={`#${l.id}`} onClick={(e) => go(e, l.id)}>
              <small>{String(k + 1).padStart(2, "0")}</small>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="minfo">
          <a href={company.phoneLink}>{company.phone}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </div>
    </>
  );
}