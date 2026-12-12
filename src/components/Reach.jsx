"use client";
// SECTION 5 – capacity numbers, states and certifications.
import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { revealAll } from "@/lib/reveal";
import { stats, certifications } from "@/data/content";
import Counter from "./Counter";
import Split from "./Split";
import Wave from "./Wave";

export default function Reach() {
  const root = useRef(null);
  useGSAP(() => revealAll(root.current), { scope: root });

  return (
    <section id="reach" className="sec reach" ref={root}>
      <Wave fill="#ffffff" reverse />
      <div className="wrap grid">
        <div className="badge-slot" />
        <div className="copy">
          <p className="eyebrow reveal">Capacity &amp; reach</p>
          <h2 className="reveal-words">
            <Split>Built to</Split> <em><Split>reach</Split></em> <Split>every shelf.</Split>
          </h2>

          <div className="stats">
            {stats.map((s) => (
              <div className="stat reveal" key={s.label}>
                <b>
                  <Counter to={s.to} decimals={s.decimals} />
                  {s.suffix}
                </b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          <p className="mini reveal">
            Present in Maharashtra, Telangana, Karnataka, Goa and Gujarat, with wider distribution reaching
            Punjab, Haryana, Delhi, Uttar Pradesh, Assam, Bihar, Jharkhand and Odisha.
          </p>
          <ul className="certs reveal">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="foot reveal">
            *Capacity, reach and certification statements are company-published. Please verify current
            certificates directly with the company.
          </p>
        </div>
      </div>
    </section>
  );
}
