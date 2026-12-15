"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { getProduct, type Product } from "@/lib/products";
import { formatPEN } from "@/lib/format";
import { BottleArt } from "@/components/product/BottleArt";

const p = getProduct("lattafa-khamrah") as Product;

const STAGES = [
  {
    key: "top",
    title: "Salida",
    time: "0 — 15 min",
    text: "La primera impresión. Las especias se encienden sobre la piel como una cerilla en la oscuridad.",
    notes: p.notes.top,
    level: 1,
  },
  {
    key: "heart",
    title: "Corazón",
    time: "15 min — 4 h",
    text: "El alma del perfume. Dátiles maduros y praliné se abren como una puerta hacia un patio interior.",
    notes: p.notes.heart,
    level: 0.62,
  },
  {
    key: "base",
    title: "Fondo",
    time: "4 h — 12 h",
    text: "Lo que queda cuando te vas. Vainilla, mirra y benjuí: una estela que habita la habitación.",
    notes: p.notes.base,
    level: 0.3,
  },
] as const;

export function Spotlight() {
  const [active, setActive] = useState(0);

  return (
    <section className="grain relative overflow-x-clip bg-noir-2 text-ivory" aria-labelledby="spot-title">
      <div className="mx-auto grid max-w-[1500px] lg:grid-cols-2">
        <div className="relative lg:h-screen lg:sticky lg:top-0">
          <div
            className="stage flex h-[70svh] items-center justify-center lg:h-full"
            style={{ background: `radial-gradient(80% 60% at 50% 60%, ${p.art.bg}, #0b0a09)`, ["--glow" as string]: p.art.glow }}
          >
            <motion.div
              className="h-[62%]"
              animate={{ filter: `drop-shadow(0 0 ${40 + active * 30}px ${p.art.glow}${["33", "44", "66"][active]})` }}
              transition={{ duration: 1.2 }}
            >
              <BottleArt product={p} className="h-full w-auto" title={`${p.brand} ${p.name}`} />
            </motion.div>
            <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex lg:left-10">
              <span className="eyebrow [writing-mode:vertical-rl] text-ivory/50">Evaporación</span>
              <span className="relative block h-40 w-px bg-ivory/15">
                <motion.span
                  className="absolute inset-x-0 bottom-0 bg-brass"
                  animate={{ height: `${STAGES[active].level * 100}%` }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex justify-between p-6 text-[11px] tracking-[0.25em] text-ivory/60 uppercase lg:p-10">
              <span>{p.brand} · {p.year}</span>
              <span>{formatPEN(p.sizes[0].price)} · {p.sizes[0].ml} ml</span>
            </div>
          </div>
        </div>

        <div className="px-5 py-20 md:px-14 lg:py-0">
          <div className="flex min-h-[60vh] flex-col justify-center lg:min-h-screen">
            <p className="eyebrow text-brass">Capítulo III — Anatomía de un aroma</p>
            <h2 id="spot-title" className="display mt-6 text-6xl md:text-[7rem]">
              Khamrah
            </h2>
            <p className="mt-6 max-w-md text-ivory/65">{p.description}</p>
            <Link href={`/perfume/${p.slug}`} className="btn btn-ghost-dark mt-10 self-start">
              Descubrir Khamrah
            </Link>
          </div>
          {STAGES.map((s, i) => (
            <motion.article
              key={s.key}
              className="flex min-h-[70vh] flex-col justify-center border-t border-ivory/10 py-16 lg:min-h-screen"
              onViewportEnter={() => setActive(i)}
              viewport={{ amount: 0.6 }}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-xl text-brass italic">0{i + 1}</span>
                <span className="eyebrow text-ivory/45">{s.time}</span>
              </div>
              <h3 className="display mt-6 text-5xl md:text-7xl">Notas de {s.title.toLowerCase()}</h3>
              <p className="mt-6 max-w-md text-ivory/65">{s.text}</p>
              <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
                {s.notes.map((n) => (
                  <li key={n} className="font-display text-2xl italic text-ivory/90">
                    {n}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
