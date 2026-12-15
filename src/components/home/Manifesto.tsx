"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TEXT =
  "Un perfume no se lleva: se habita. Es la frase que no dijiste, el recuerdo que dejas en una habitación vacía, la firma invisible de una noche que nadie olvidará.";

const FACTS = [
  { n: "14", label: "Fragancias en curaduría" },
  { n: "03", label: "Casas: diseñador, nicho y árabe" },
  { n: "24", label: "Regiones del Perú con envío" },
];

export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        "[data-w]",
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: "[data-text]", start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-ivory px-5 py-28 md:px-10 md:py-44" aria-labelledby="manifesto-title">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex items-center gap-4">
          <span className="h-px w-12 bg-noir/40" />
          <h2 id="manifesto-title" className="eyebrow text-ash">
            Manifiesto
          </h2>
        </div>
        <p data-text className="mt-10 max-w-[22ch] font-display text-[2.4rem] leading-[1.08] font-light tracking-[-0.01em] md:max-w-[26ch] md:text-[4.6rem]">
          {TEXT.split(" ").map((w, i) => (
            <span key={i} data-w className="inline">
              {w}{" "}
            </span>
          ))}
        </p>
        <dl className="mt-20 grid gap-10 border-t border-noir/15 pt-10 sm:grid-cols-3 md:mt-28">
          {FACTS.map((f) => (
            <div key={f.label} className="flex items-baseline gap-5">
              <dt className="display text-6xl md:text-7xl">{f.n}</dt>
              <dd className="max-w-[16ch] text-[13px] leading-snug text-ash">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
