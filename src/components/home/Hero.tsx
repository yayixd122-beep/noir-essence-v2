"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { getProduct, type Product } from "@/lib/products";
import { useHydrated } from "@/lib/store";
import { BottleArt } from "@/components/product/BottleArt";
import { SmokeCanvas } from "./SmokeCanvas";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SLIDES = ["lattafa-khamrah", "versace-eros", "bharara-king"].map((s) => getProduct(s)) as Product[];
const LINES = ["Dátiles y canela al caer la noche.", "Menta helada contra vainilla ardiente.", "Una corona de cítricos sobre ámbar."];

function LimaClock() {
  const hydrated = useHydrated();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  if (!hydrated) return <span className="tabular-nums">Lima — --:--</span>;
  const time = new Intl.DateTimeFormat("es-PE", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "America/Lima" }).format(now);
  return <span className="tabular-nums">Lima — {time}</span>;
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const spot = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const product = SLIDES[index];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [paused]);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      if (!reduce) {
        tl.to("[data-bar=top]", { yPercent: -100, duration: 1.6, ease: "expo.inOut" }, 0.2)
          .to("[data-bar=bottom]", { yPercent: 100, duration: 1.6, ease: "expo.inOut" }, 0.2)
          .from("[data-letter]", { yPercent: 115, duration: 1.6, stagger: 0.045 }, 0.9)
          .from("[data-stage]", { opacity: 0, scale: 0.86, y: 60, duration: 2.2 }, 0.8)
          .from("[data-fade]", { opacity: 0, y: 18, duration: 1.2, stagger: 0.08 }, 1.5);

        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
          .to("[data-stage]", { yPercent: 18, scale: 0.88, ease: "none" }, 0)
          .to("[data-word=noir]", { xPercent: -12, ease: "none" }, 0)
          .to("[data-word=essence]", { xPercent: 10, ease: "none" }, 0)
          .to("[data-veil]", { opacity: 0.75, ease: "none" }, 0);
      } else {
        gsap.set("[data-bar]", { display: "none" });
      }

      const el = spot.current;
      if (!el || reduce) return;
      const xTo = gsap.quickTo(el, "--mx", { duration: 0.8, ease: "power3" });
      const yTo = gsap.quickTo(el, "--my", { duration: 0.8, ease: "power3" });
      const onMove = (e: PointerEvent) => {
        const r = root.current!.getBoundingClientRect();
        xTo(((e.clientX - r.left) / r.width) * 100);
        yTo(((e.clientY - r.top) / r.height) * 100);
      };
      root.current!.addEventListener("pointermove", onMove);
      return () => root.current?.removeEventListener("pointermove", onMove);
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="grain relative h-[100svh] min-h-[640px] overflow-hidden bg-noir text-ivory"
      aria-label="Noir Essence — portada"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* atmosphere */}
      <motion.div
        className="absolute inset-0"
        animate={{ background: `radial-gradient(55% 60% at 50% 55%, ${product.art.glow}33, transparent 70%), radial-gradient(90% 70% at 50% 110%, ${product.art.bg}, #0b0a09 70%)` }}
        transition={{ duration: 1.6, ease: "easeInOut" }}
      />
      <SmokeCanvas color={product.art.glow} className="absolute inset-0 h-full w-full opacity-90" />
      <div
        ref={spot}
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(28vmax 28vmax at calc(var(--mx, 50) * 1%) calc(var(--my, 45) * 1%), rgba(255,240,220,0.09), transparent 70%)" }}
      />

      {/* giant title */}
      <h1 className="pointer-events-none absolute inset-0 flex flex-col justify-center px-4 md:px-10" aria-label="Noir Essence">
        <span data-word="noir" className="display block overflow-hidden text-[27vw] leading-[0.8] md:text-[19vw]" aria-hidden>
          {"Noir".split("").map((l, i) => (
            <span key={i} data-letter className="inline-block">
              {l}
            </span>
          ))}
        </span>
        <span data-word="essence" className="display block self-end overflow-hidden text-[22vw] leading-[0.85] italic md:text-[15vw]" aria-hidden>
          {"Essence".split("").map((l, i) => (
            <span key={i} data-letter className="inline-block text-transparent [-webkit-text-stroke:1px_rgba(243,239,231,0.65)]">
              {l}
            </span>
          ))}
        </span>
      </h1>

      {/* bottle stage */}
      <div data-stage className="absolute inset-x-0 top-[24%] bottom-[25%] flex md:top-[14%] md:bottom-[16%] items-center justify-center">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={product.slug}
            className="h-full"
            initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -30, filter: "blur(12px)" }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="h-full animate-float">
              <BottleArt product={product} className="h-full w-auto drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)]" title={`${product.brand} ${product.name}`} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div data-veil className="pointer-events-none absolute inset-0 bg-noir opacity-0" />

      {/* slate */}
      <div className="absolute inset-x-0 top-[calc(var(--header-total)+1.25rem)] flex justify-between px-5 text-[10.5px] tracking-[0.3em] text-ivory/55 uppercase md:px-10">
        <span data-fade>Capítulo I — La noche</span>
        <span data-fade>
          <LimaClock />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 grid grid-cols-1 items-end gap-6 px-5 pb-8 md:grid-cols-3 md:px-10 md:pb-10">
        <div data-fade className="max-w-xs">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              className="font-display text-2xl leading-tight italic md:text-3xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.7 }}
            >
              {LINES[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        <div data-fade className="hidden flex-col items-center gap-3 md:flex">
          <span className="eyebrow text-ivory/50">Desliza</span>
          <span className="relative block h-12 w-px overflow-hidden bg-ivory/15">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-ivory"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: [0.76, 0, 0.24, 1] }}
            />
          </span>
        </div>

        <div data-fade className="flex items-end justify-between gap-6 md:justify-end">
          <div className="flex gap-2" role="tablist" aria-label="Fragancias destacadas">
            {SLIDES.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`${s.brand} ${s.name}`}
                onClick={() => setIndex(i)}
                className="group py-3"
              >
                <span className="relative block h-px w-10 overflow-hidden bg-ivory/25">
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute inset-0 origin-left bg-ivory"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: paused ? 0.4 : 6.5, ease: "linear" }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          <Link href={`/perfume/${product.slug}`} className="group text-right" data-cursor="Ver">
            <span className="eyebrow block text-ivory/50">
              {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")} · {product.brand}
            </span>
            <span className="mt-1 inline-flex items-center gap-2 font-display text-3xl md:text-4xl">
              {product.name}
              <ArrowUpRight size={20} strokeWidth={1} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </Link>
        </div>
      </div>

      {/* letterbox curtains (hidden without JS) */}
      <noscript>
        <style>{"[data-bar]{display:none}"}</style>
      </noscript>
      <div data-bar="top" className="absolute inset-x-0 top-0 z-20 h-1/2 bg-black" aria-hidden />
      <div data-bar="bottom" className="absolute inset-x-0 bottom-0 z-20 h-1/2 bg-black" aria-hidden />
    </section>
  );
}
