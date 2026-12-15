"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ritual from "../../../public/images/ritual.jpg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  { t: "Pulso", d: "Muñecas, cuello, detrás de las orejas: donde la sangre lo calienta." },
  { t: "Distancia", d: "A quince centímetros. Un velo, no una nube." },
  { t: "Silencio", d: "No frotes. Deja que el perfume encuentre su propio tiempo." },
];

export function Ritual() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo("[data-img]", { yPercent: -12, scale: 1.15 }, { yPercent: 12, scale: 1.05, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo("[data-frame]", { clipPath: "inset(18% 12% 18% 12%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 15%", scrub: true } });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-ivory" aria-labelledby="ritual-title">
      <div data-frame className="relative h-[110svh] overflow-hidden">
        <div data-img className="absolute inset-0">
          <Image src={ritual} alt="Frasco de perfume ámbar sin etiqueta sobre lino, bañado por luz cálida" fill sizes="100vw" className="object-cover" placeholder="blur" quality={80} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-noir/85 via-noir/25 to-noir/10" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-16 text-ivory md:px-10 md:pb-24">
          <div className="mx-auto max-w-[1400px]">
            <p className="eyebrow text-brass-soft">El ritual</p>
            <h2 id="ritual-title" className="display mt-5 max-w-4xl text-5xl md:text-8xl">
              Aplícalo y olvídalo. <em>Los demás lo recordarán por ti.</em>
            </h2>
            <ol className="mt-14 grid gap-8 border-t border-ivory/20 pt-8 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.t} className="flex gap-5">
                  <span className="font-display text-lg text-brass-soft italic">0{i + 1}</span>
                  <div>
                    <h3 className="eyebrow">{s.t}</h3>
                    <p className="mt-2 max-w-xs text-[14px] text-ivory/70">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
