"use client";
/* ------------------------------------------------------------------
   THE MOVING LOGO  (read src/data/badgePoses.js first)

   Layers (outside -> inside):
     #badge-lift   fixed full-screen layer. At the very end it is lifted up
                   so the logo scrolls away together with the Contact section.
     .trail x3     ghost copies that lag behind  -> motion trail
     #badge        travels between sections (x, y, scale, rotation)
       .badge-fx     squash / stretch / lean depending on speed
         .badge-tilt   3D tilt that follows the mouse
           .badge-float  floating + pulse
             ring, logo, shine

   Effects
     1. Poses blend while you scroll        (progress + smooth follow)
     2. Speed -> lean, stretch, motion blur (ticker)
     3. Ghost trail that appears when fast  (ticker)
     4. Milk splash + light shine on arrival
     5. Pulse when a step / category changes ("badge:pulse" event)
     6. In CONTACT the logo lands, settles and STOPS (no float, no tilt)

   IMPORTANT: render <Badge /> LAST in page.js so the pinned sections
   create their scroll triggers before this component does.
------------------------------------------------------------------- */
import { useRef, useEffect } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { desktopPoses, mobilePoses, poseOrder } from "@/data/badgePoses";
import { isMobile } from "@/lib/viewport";

const TRAIL_LAG = [0.16, 0.09, 0.05]; // smaller = trails further behind
const TRAIL_ALPHA = [0.5, 0.32, 0.2];
const clamp = gsap.utils.clamp;

export default function Badge() {
  const lift = useRef(null);
  const badge = useRef(null);
  const fx = useRef(null);
  const tilt = useRef(null);
  const float = useRef(null);
  const ring = useRef(null);
  const shine = useRef(null);
  const trails = useRef([]);

  const locked = useRef(false);
  const floatTweens = useRef([]);
  const lastBurst = useRef(0);
  const lockCall = useRef(null);

  /* ---------- helpers (only use refs, so safe to call from anywhere) ---------- */

  // milk-drop splash around the logo
  const burst = (strength = 1, force = false) => {
    if (prefersReducedMotion() || !badge.current || !lift.current) return;
    const now = performance.now();
    if (!force && now - lastBurst.current < 700) return;
    lastBurst.current = now;

    const L = lift.current.getBoundingClientRect();
    const r = badge.current.getBoundingClientRect();
    const cx = r.left + r.width / 2 - L.left;
    const cy = r.top + r.height / 2 - L.top;
    const count = Math.round(10 + 8 * strength);

    for (let i = 0; i < count; i++) {
      const el = document.createElement("i");
      el.className = "splash";
      lift.current.appendChild(el);
      const size = gsap.utils.random(5, 15) * Math.max(0.6, strength);
      const angle = gsap.utils.random(-Math.PI * 0.95, -Math.PI * 0.05); // fan upwards
      const dist = gsap.utils.random(0.45, 1.15) * r.width * 0.55;
      gsap.set(el, { x: cx, y: cy, width: size, height: size, xPercent: -50, yPercent: -50, scale: 0, opacity: 1 });
      gsap
        .timeline({ onComplete: () => el.remove() })
        .to(el, { x: cx + Math.cos(angle) * dist, y: cy + Math.sin(angle) * dist, scale: 1, duration: 0.55, ease: "power3.out" })
        .to(el, { y: "+=" + r.height * 0.7, opacity: 0, duration: 0.75, ease: "power2.in" }, ">-0.05");
    }
    sweepShine();
  };

  // light sweeping across the logo
  const sweepShine = () => {
    if (!shine.current) return;
    gsap.fromTo(shine.current, { backgroundPosition: "160% 0" }, { backgroundPosition: "-60% 0", duration: 1.1, ease: "power2.inOut", overwrite: true });
  };

  // idle floating (killed when the logo lands on Contact)
  const startFloat = () => {
    floatTweens.current.forEach((t) => t.kill());
    floatTweens.current = [
      gsap.to(float.current, { y: -14, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 }),
      gsap.to(float.current, { rotation: 1.6, duration: 4.6, ease: "sine.inOut", yoyo: true, repeat: -1 }),
    ];
  };

  // logo lands on Contact: settle, splash, then stay perfectly still
  const lock = () => {
    if (locked.current) return;
    locked.current = true;
    floatTweens.current.forEach((t) => t.kill());
    floatTweens.current = [];
    trails.current.forEach((t) => t && (t.style.opacity = 0));
    badge.current.style.setProperty("--bl", "0px");
    gsap.to(float.current, { y: 0, rotation: 0, scale: 1, duration: 1.2, ease: "elastic.out(1,0.55)", overwrite: true });
    gsap.to(tilt.current, { rotationX: 0, rotationY: 0, duration: 1, ease: "power3.out", overwrite: true });
    gsap.fromTo(fx.current, { scaleX: 1.08, scaleY: 0.9, skewX: 0 }, { scaleX: 1, scaleY: 1, duration: 1.4, ease: "elastic.out(1,0.4)", overwrite: true });
    burst(1.5, true);
  };

  // leaving Contact (scrolling back up): move again
  const unlock = () => {
    lockCall.current && lockCall.current.kill();
    if (!locked.current) return;
    locked.current = false;
    if (!prefersReducedMotion()) startFloat();
  };

  /* ---------- 1) pose travel (reverts automatically) ---------- */
  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      gsap.set(badge.current, { xPercent: -50, yPercent: -50, transformPerspective: 1000 });

      if (!reduce) {
        gsap.from(tilt.current, { scale: 0.55, opacity: 0, rotation: -8, duration: 1.6, ease: "expo.out", delay: 0.2 });
      }

      const mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width: 861px)", mobile: "(max-width: 860px)" }, (ctx) => {
        const poses = ctx.conditions.desktop ? desktopPoses : mobilePoses;
        const section = (id) => document.getElementById(id);
        const num = (v) => (typeof v === "function" ? v() : v);
        const KEYS = ["x", "y", "scale", "rotation", "rotationY"];

        // One ScrollTrigger per section change. It does NOT animate anything itself –
        // it only remembers how far (0 → 1) we are between two poses.
        // (Many tweens fighting over the same logo can finish in the wrong order when
        //  you jump far down the page, so one calculation below decides the pose.)
        const hops = poseOrder.slice(1);
        const progress = hops.map(() => 0);
        const triggers = hops.map((id, i) =>
          ScrollTrigger.create({
            trigger: section(id),
            start: "top 88%", // starts moving when the next section peeks in …
            end: "top 28%",   // … and arrives here
            onUpdate: (self) => (progress[i] = self.progress),
            onRefresh: (self) => (progress[i] = self.progress),
            onLeave: () => { if (id !== "contact") gsap.delayedCall(0.7, () => burst(0.5 + poses[id].scale * 0.7)); },
            onLeaveBack: () => gsap.delayedCall(0.7, () => burst(0.5 + poses[poseOrder[i]].scale * 0.7)),
          })
        );

        // the pose the logo SHOULD have right now, from the scroll progress
        const targetPose = () => {
          let k = -1;
          for (let i = 0; i < progress.length; i++) if (progress[i] > 0) k = i;
          if (k < 0) return KEYS.map((key) => num(poses.hero[key]));
          const from = poses[poseOrder[k]];
          const to = poses[poseOrder[k + 1]];
          const p = gsap.parseEase(to.ease || "power2.inOut")(Math.min(1, progress[k]));
          return KEYS.map((key) => num(from[key]) + (num(to[key]) - num(from[key])) * p);
        };

        // every frame: glide the logo toward that pose (this is the smooth "catch-up")
        let cur = null;
        const follow = (time, dt) => {
          const t = targetPose();
          if (!cur || reduce) cur = t.slice();
          else {
            const f = 1 - Math.exp(-dt * 0.0075); // ~ 0.12 per frame at 60fps
            cur = cur.map((v, i) => v + (t[i] - v) * f);
          }
          gsap.set(badge.current, { x: cur[0], y: cur[1], scale: cur[2], rotation: cur[3], rotationY: cur[4] });
        };
        gsap.ticker.add(follow);
        follow(0, 16);

        // progress ring: visible only while the Journey section is on screen
        const ringIn = ScrollTrigger.create({ trigger: section("journey"), start: "top 70%", end: "top 25%" });
        const ringOut = ScrollTrigger.create({ trigger: section("products"), start: "top 90%", end: "top 55%" });
        const ringTick = () => {
          ring.current.style.opacity = (Math.min(1, ringIn.progress) * (1 - Math.min(1, ringOut.progress))).toFixed(3);
        };
        gsap.ticker.add(ringTick);

        // at the very end the footer scrolls in: carry the logo up with the page
        gsap.to(lift.current, {
          y: () => -(document.querySelector(".footer")?.offsetHeight || 0),
          ease: "none",
          scrollTrigger: {
            trigger: document.querySelector(".footer"),
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          gsap.ticker.remove(follow);
          gsap.ticker.remove(ringTick);
          triggers.forEach((t) => t.kill());
          ringIn.kill();
          ringOut.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: lift }
  );

  /* ---------- 2) effects that run every frame / on events ---------- */
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const hasHover = window.matchMedia("(hover:hover)").matches;
    const cleanups = [];

    // pointer tilt
    if (!reduce && hasHover) {
      const rx = gsap.quickTo(tilt.current, "rotationX", { duration: 0.8, ease: "power3" });
      const ry = gsap.quickTo(tilt.current, "rotationY", { duration: 0.8, ease: "power3" });
      const move = (e) => {
        if (locked.current) return;
        ry((e.clientX / window.innerWidth - 0.5) * 16);
        rx(-(e.clientY / window.innerHeight - 0.5) * 12);
      };
      window.addEventListener("pointermove", move);
      cleanups.push(() => window.removeEventListener("pointermove", move));
    }

    if (!reduce) {
      startFloat();

      // speed-based squash, lean, blur and ghost trail
      let lastX = 0, lastY = 0, vx = 0, vy = 0, ready = false;
      const trailState = TRAIL_LAG.map(() => ({ x: 0, y: 0, s: 1, r: 0, ry: 0 }));

      const tick = () => {
        const el = badge.current;
        if (!el) return;
        const bx = gsap.getProperty(el, "x");
        const by = gsap.getProperty(el, "y");
        const bs = gsap.getProperty(el, "scaleX");
        const br = gsap.getProperty(el, "rotation");
        const bry = gsap.getProperty(el, "rotationY");

        if (!ready) {
          ready = true;
          lastX = bx; lastY = by;
          trailState.forEach((t) => Object.assign(t, { x: bx, y: by, s: bs, r: br, ry: bry }));
        }

        vx += (bx - lastX - vx) * 0.25; // smoothed speed in px per frame
        vy += (by - lastY - vy) * 0.25;
        lastX = bx; lastY = by;

        if (locked.current) return; // landed on Contact -> everything stays still

        // phones: lighter effect (small lean only, no trail, no blur) = smoother scrolling
        if (isMobile()) {
          gsap.set(fx.current, {
            skewX: clamp(-7, 7, -vx * 0.12),
            scaleX: 1 + Math.min(Math.abs(vx) * 0.003, 0.06),
            scaleY: 1,
          });
          return;
        }

        const speed = Math.hypot(vx, vy);
        gsap.set(fx.current, {
          skewX: clamp(-14, 14, -vx * 0.22),
          scaleX: 1 + Math.min(Math.abs(vx) * 0.006, 0.12),
          scaleY: 1 + Math.min(Math.abs(vy) * 0.006, 0.1) - Math.min(Math.abs(vx) * 0.0025, 0.05),
        });
        el.style.setProperty("--bl", Math.min(2.4, speed * 0.08).toFixed(2) + "px");

        trails.current.forEach((t, i) => {
          if (!t) return;
          const st = trailState[i];
          const k = TRAIL_LAG[i];
          st.x += (bx - st.x) * k;
          st.y += (by - st.y) * k;
          st.s += (bs - st.s) * k;
          st.r += (br - st.r) * k;
          st.ry += (bry - st.ry) * k;
          gsap.set(t, { x: st.x, y: st.y, scale: st.s, rotation: st.r, rotationY: st.ry, xPercent: -50, yPercent: -50, transformPerspective: 1000 });
          const gap = Math.hypot(bx - st.x, by - st.y) + Math.abs(bs - st.s) * 220;
          t.style.opacity = (Math.min(1, gap / 260) * TRAIL_ALPHA[i]).toFixed(3);
        });
      };
      gsap.ticker.add(tick);
      cleanups.push(() => gsap.ticker.remove(tick));
    }

    // pulse when a step / category changes
    const onPulse = (e) => {
      if (locked.current || reduce) return;
      const d = e.detail || {};
      gsap.fromTo(float.current, { scale: 1 }, { scale: 1.08, duration: 0.16, ease: "power2.out", yoyo: true, repeat: 1, overwrite: "auto" });
      if (d.burst) burst(d.strength || 0.5);
      else sweepShine();
    };
    window.addEventListener("badge:pulse", onPulse);
    cleanups.push(() => window.removeEventListener("badge:pulse", onPulse));

    // the logo lands on Contact and stops
    const contact = document.getElementById("contact");
    const st = ScrollTrigger.create({
      trigger: contact,
      start: "top 28%",
      onEnter: () => { lockCall.current = gsap.delayedCall(0.8, lock); }, // wait until it has arrived
      onLeaveBack: unlock,
    });
    cleanups.push(() => st.kill());

    return () => {
      cleanups.forEach((fn) => fn());
      floatTweens.current.forEach((t) => t.kill());
      floatTweens.current = [];
      lockCall.current && lockCall.current.kill();
      locked.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div id="badge-lift" ref={lift} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div className="trail" key={i} ref={(el) => (trails.current[i] = el)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo.png" alt="" draggable="false" />
        </div>
      ))}

      <div id="badge" ref={badge}>
        <div className="badge-fx" ref={fx}>
          <div className="badge-tilt" ref={tilt}>
            <div className="badge-float" ref={float}>
              <svg className="badge-ring" viewBox="0 0 390 300" preserveAspectRatio="none" ref={ring}>
                <ellipse className="ring-track" cx="195" cy="150" rx="190" ry="146" pathLength="1" />
                <ellipse className="ring-bar" cx="195" cy="150" rx="190" ry="146" pathLength="1" />
              </svg>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logo.png" alt="Nature Delight – Pure as Nature" draggable="false" />
              <div className="badge-shine" ref={shine} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}