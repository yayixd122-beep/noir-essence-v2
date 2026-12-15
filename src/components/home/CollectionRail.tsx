"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CollectionRail() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.fromTo(
          "[data-progress]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="grain relative overflow-hidden bg-noir text-ivory lg:h-screen" aria-labelledby="rail-title">
      <div className="flex h-full flex-col justify-center py-24 lg:py-0">
        <div className="flex flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between md:px-10">
          <div>
            <p className="eyebrow text-brass">Capítulo II</p>
            <h2 id="rail-title" className="display mt-4 text-6xl md:text-8xl">
              La colección
            </h2>
          </div>
          <div className="flex items-end gap-10">
            <p className="max-w-xs text-[13px] text-ivory/60">
              Catorce fragancias elegidas por su carácter. De las casas de diseñador a los secretos de la perfumería árabe.
            </p>
            <Link href="/coleccion" className="group hidden shrink-0 items-center gap-3 text-[11px] tracking-[0.25em] uppercase md:inline-flex">
              <span className="link-line">Ver todo</span>
              <ArrowRight size={14} strokeWidth={1.25} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div
          ref={track}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 md:px-10 lg:mt-14 lg:w-max lg:snap-none lg:gap-6 lg:overflow-visible"
        >
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} tone="dark" className="w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-[22vw] lg:max-w-[340px]" />
          ))}
          <Link
            href="/coleccion"
            className="flex w-[72vw] shrink-0 snap-start flex-col justify-between border border-ivory/15 p-8 transition-colors hover:bg-ivory hover:text-noir sm:w-[42vw] lg:w-[22vw] lg:max-w-[340px]"
          >
            <span className="eyebrow">Fin del capítulo</span>
            <span className="display text-5xl">
              Toda la <em>colección</em>
            </span>
            <ArrowRight size={28} strokeWidth={1} />
          </Link>
        </div>

        <div className="mx-5 mt-10 hidden h-px bg-ivory/10 md:mx-10 lg:block">
          <div data-progress className="h-px origin-left bg-ivory/70" />
        </div>
      </div>
    </section>
  );
}
