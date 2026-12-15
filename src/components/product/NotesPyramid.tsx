"use client";

import { motion } from "motion/react";
import type { Product } from "@/lib/products";

const TIERS = [
  { key: "top", title: "Salida", time: "Los primeros 15 minutos", width: "md:w-[60%]" },
  { key: "heart", title: "Corazón", time: "De 15 minutos a 4 horas", width: "md:w-[80%]" },
  { key: "base", title: "Fondo", time: "De 4 horas en adelante", width: "md:w-full" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

export function NotesPyramid({ product: p }: { product: Product }) {
  return (
    <section className="grain relative overflow-hidden bg-noir px-5 py-28 text-ivory md:px-10 md:py-40" aria-labelledby="pyramid-title">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ background: `radial-gradient(50% 40% at 50% 30%, ${p.art.glow}22, transparent 70%)` }}
      />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-brass">Pirámide olfativa</p>
            <h2 id="pyramid-title" className="display mt-4 text-5xl md:text-8xl">
              Cómo se <em>revela</em>
            </h2>
          </div>
          <p className="max-w-sm text-[14px] text-ivory/60">
            Un perfume es una historia en tres actos. Las notas más volátiles se presentan primero; las más densas permanecen hasta el final.
          </p>
        </div>

        <div className="mt-20 space-y-3">
          {TIERS.map((t, i) => (
            <motion.div
              key={t.key}
              className={`mx-auto w-full ${t.width}`}
              initial={{ opacity: 0, clipPath: "inset(0 50% 0 50%)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0%)" }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.4, delay: i * 0.15, ease }}
            >
              <div className="grid gap-6 border border-ivory/15 bg-ivory/[0.025] px-6 py-8 md:grid-cols-[180px_1fr_auto] md:items-center md:px-10">
                <div>
                  <span className="font-display text-lg text-brass italic">Acto {["I", "II", "III"][i]}</span>
                  <h3 className="display mt-1 text-4xl">{t.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {p.notes[t.key].map((n, j) => (
                    <motion.li
                      key={n}
                      className="font-display text-2xl italic md:text-[1.7rem]"
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.5 + i * 0.15 + j * 0.06, ease }}
                    >
                      {n}
                    </motion.li>
                  ))}
                </ul>
                <span className="eyebrow text-[10px] text-ivory/45">{t.time}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 grid gap-16 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h3 className="eyebrow text-ivory/60">Acordes principales</h3>
            <p className="mt-4 max-w-xs text-[14px] text-ivory/50">La intensidad relativa de cada faceta, tal como la percibe la piel.</p>
          </div>
          <ul className="space-y-6">
            {p.accords.map((a, i) => (
              <li key={a.name}>
                <div className="flex items-baseline justify-between text-[13px]">
                  <span className="tracking-[0.08em]">{a.name}</span>
                  <span className="tabular-nums text-ivory/45">{a.value}%</span>
                </div>
                <div className="mt-2 h-px bg-ivory/10">
                  <motion.div
                    className="h-px origin-left"
                    style={{ background: `linear-gradient(90deg, ${p.art.glow}, #f3efe7)` }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: a.value / 100 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, delay: i * 0.1, ease }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
