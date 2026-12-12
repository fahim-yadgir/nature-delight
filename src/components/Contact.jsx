"use client";
// SECTION 6 – final call to action. The logo returns to the centre above this text.
import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { revealAll } from "@/lib/reveal";
import { company } from "@/data/content";
import Split from "./Split";
import Magnetic from "./Magnetic";
import Wave from "./Wave";

export default function Contact() {
  const root = useRef(null);
  useGSAP(() => revealAll(root.current), { scope: root });

  return (
    <section id="contact" className="sec cta" ref={root}>
      <Wave fill="#0a5a9e" />
      <div className="cta-inner wrap">
        <h2 className="reveal-words">
          <Split>Bring home the</Split> <em><Split>goodness.</Split></em>
        </h2>
        <p className="lead reveal">
          Distributors, institutional buyers and bulk partners – talk to our team.
        </p>
        <div className="btns reveal">
          <Magnetic className="btn btn-light" href={company.phoneLink}>Call {company.phone}</Magnetic>
          <Magnetic className="btn btn-ghost" href={`mailto:${company.email}`}>{company.email}</Magnetic>
        </div>
      </div>
    </section>
  );
}
