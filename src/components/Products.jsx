"use client";
/* ------------------------------------------------------------------
   SECTION 4 – PRODUCTS (pinned)

   5 categories, each with several products. The screen stays pinned and
   your scroll is shared out over ALL products in order:

       Beverages:  p1 p2 p3 p4 p5 p6   <- scrolling moves through these
       Condensed:  p1 p2 p3 p4         <- then these …
       …

   So while you are "inside" a category the scroll changes that
   category's product + image, and when its last product is reached the
   next category begins. Click any name on the left to jump there.
   Phones: swipe the card left / right to change product.
------------------------------------------------------------------- */
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { scrollTo } from "@/lib/scroll";
import { getVH, isMobile } from "@/lib/viewport";
import { productCategories as cats, upcomingProducts, SHOW_IMAGE_HINTS } from "@/data/content";
import PackArt from "./PackArt";
import Wave from "./Wave";

const pad = (n) => String(n + 1).padStart(2, "0");

// one flat list of every product (+ which category it belongs to)
const flat = cats.flatMap((cat, ci) => cat.items.map((item, ii) => ({ ci, ii, item })));
const TOTAL = flat.length;
// index in `flat` where each category starts
const starts = cats.map((_, ci) => flat.findIndex((f) => f.ci === ci));

export default function Products() {
  const root = useRef(null);
  const pin = useRef(null);
  const stRef = useRef(null);
  const prev = useRef(0);
  const [idx, setIdx] = useState(0);

  const { ci, ii, item } = flat[idx];
  const cat = cats[ci];

  /* 1) pin the section and map scroll progress -> product index */
  useGSAP(
    () => {
      stRef.current = ScrollTrigger.create({
        trigger: pin.current,
        start: "top top",
        // scroll length (a little shorter on phones)
        end: () => "+=" + Math.round(getVH() * (isMobile() ? 0.42 : 0.5) * TOTAL),
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const exact = self.progress * TOTAL; // 0 … TOTAL
          const i = Math.min(TOTAL - 1, Math.floor(exact));
          setIdx(i);
          // how far we are inside the current category (0 … 1) -> progress line
          const c = flat[i].ci;
          const within = (exact - starts[c]) / cats[c].items.length;
          root.current.style.setProperty("--cat-p", Math.max(0, Math.min(1, within)).toFixed(3));
        },
      });
    },
    { scope: root }
  );

  /* 2) animate whenever the product changes */
  useGSAP(
    () => {
      const was = prev.current;
      prev.current = idx;
      if (prefersReducedMotion() || was === idx) return;

      const dir = idx > was ? 1 : -1; // slide direction follows scroll direction
      const newCategory = flat[idx].ci !== flat[was].ci;

      gsap.fromTo(".pimg-inner", { x: dir * 110, rotation: dir * 12, opacity: 0, scale: 0.8 },
        { x: 0, rotation: 0, opacity: 1, scale: 1, duration: 0.75, ease: "power3.out" });
      gsap.fromTo(".pmeta > *", { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power3.out" });

      if (newCategory) {
        gsap.to(root.current, { backgroundColor: cats[flat[idx].ci].tint, duration: 0.9, ease: "power2.out" });
        gsap.fromTo(".pcat", { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
        gsap.fromTo(".pimg", { scale: 0.88 }, { scale: 1, duration: 0.9, ease: "elastic.out(1,0.5)" });
        try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} // tiny tap on Android phones
      }
      // tell the logo to pulse (bigger splash on a new category)
      window.dispatchEvent(new CustomEvent("badge:pulse", { detail: { burst: newCategory, strength: 0.5 } }));
    },
    { dependencies: [idx], scope: root }
  );

  // phones: swipe the card left / right to go to the next / previous product
  const swipe = useRef({ x: 0, y: 0 });
  const onTouchStart = (e) => {
    const t = e.touches[0];
    swipe.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - swipe.current.x;
    const dy = t.clientY - swipe.current.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      const next = idx + (dx < 0 ? 1 : -1);
      if (next >= 0 && next < TOTAL) jump(next);
    }
  };

  // jump to a product (or to the start of a category) by scrolling there
  const jump = (flatIndex) => {
    const st = stRef.current;
    if (!st) return;
    scrollTo(st.start + ((flatIndex + 0.5) / TOTAL) * (st.end - st.start), 1.3);
  };

  return (
    <section id="products" className="sec products" ref={root} style={{ "--accent": cat.accent }}>
      <Wave fill="#eaf5fd" />
      <div className="pin" ref={pin}>
        <div className="wrap grid">
          {/* ---------- left: categories ---------- */}
          <div className="plist-wrap">
            <p className="eyebrow">Our products</p>
            <h2>
              Made for every <em>kitchen.</em>
            </h2>

            <ul className="cats">
              {cats.map((c, k) => (
                <li key={c.id} className={k === ci ? "on" : ""}>
                  <button type="button" className="cat-btn" onClick={() => jump(starts[k])}>
                    <span className="pi">{pad(k)}</span>
                    <span className="pn">{c.name}</span>
                    <span className="pc">{c.items.length}</span>
                  </button>
                  <div className="subs">
                    <ul>
                      {c.items.map((it, j) => (
                        <li key={it.name} className={k === ci && j === ii ? "on" : ""}>
                          <button type="button" onClick={() => jump(starts[k] + j)}>{it.name}</button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
            <p className="upcoming">Coming soon: {upcomingProducts.join(" · ").toLowerCase()}</p>
          </div>

          {/* ---------- right: product card ---------- */}
          <div className="pstage">
            <article className="pcard" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
              <div className="pcard-top">
                <span className="pcat">{cat.short || cat.name}</span>
                <span className="pcount"><b>{pad(ii)}</b> / {pad(cat.items.length - 1)}</span>
              </div>

              <div className="pimg">
                <div className="pimg-inner">
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.image} alt={item.name} />
                  ) : (
                    <>
                      <PackArt kind={cat.kind} />
                      {SHOW_IMAGE_HINTS && <small className="hint">add image:<br />{item.imageHint}</small>}
                    </>
                  )}
                </div>
              </div>

              <div className="pmeta">
                <h3>{item.name}</h3>
                <p>{item.note}</p>
                <ul className="chips">
                  {item.packs.map((pk) => (
                    <li key={pk}>{pk}</li>
                  ))}
                </ul>
              </div>

              <ul className="thumbs">
                {cat.items.map((it, j) => (
                  <li key={it.name} className={j === ii ? "on" : ""}>
                    <button type="button" aria-label={it.name} title={it.name} onClick={() => jump(starts[ci] + j)} />
                  </li>
                ))}
              </ul>
              <p className="swipe-hint">Swipe the card or keep scrolling</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}