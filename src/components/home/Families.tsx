"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { FAMILIES, products, type Family } from "@/lib/products";
import { BottleArt } from "@/components/product/BottleArt";

const KEYS = (Object.keys(FAMILIES) as Family[]).filter((k) => products.some((p) => p.family === k));

export function Families() {
  const [active, setActive] = useState<Family>("ambar");
  const list = products.filter((p) => p.family === active);
  const fam = FAMILIES[active];

  return (
    <section className="bg-paper px-5 py-28 md:px-10 md:py-40" aria-labelledby="families-title">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <div>
          <p className="eyebrow text-ash">Cartografía olfativa</p>
          <h2 id="families-title" className="display mt-4 max-w-md text-5xl md:text-7xl">
            Elige por <em>emoción</em>, no por etiqueta.
          </h2>
          <ul className="mt-14 border-t border-noir/15">
            {KEYS.map((k, i) => {
              const count = products.filter((p) => p.family === k).length;
              const on = k === active;
              return (
                <li key={k} className="border-b border-noir/15">
                  <Link
                    href={`/coleccion?familia=${k}`}
                    onMouseEnter={() => setActive(k)}
                    onFocus={() => setActive(k)}
                    className="group flex items-center gap-6 py-5 md:py-6"
                  >
                    <span className="eyebrow w-8 text-smoke">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={`font-display text-4xl font-light transition-all duration-700 ease-[var(--ease-lux)] md:text-5xl ${on ? "translate-x-3 italic" : "text-noir/45"}`}
                    >
                      {FAMILIES[k].label}
                    </span>
                    <span className="ml-auto hidden text-[12px] text-ash sm:block">{FAMILIES[k].line}</span>
                    <span className="ml-auto text-[12px] tabular-nums text-smoke sm:ml-6">({count})</span>
                    <ArrowUpRight size={18} strokeWidth={1} className={`transition-all duration-500 ${on ? "opacity-100" : "opacity-0"}`} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative hidden lg:block">
          <div className="sticky top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="stage relative aspect-[4/5] w-full"
                style={{ background: `linear-gradient(160deg, ${fam.tone}, #0b0a09)`, ["--glow" as string]: list[0]?.art.glow ?? "#fff" }}
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                exit={{ clipPath: "inset(0 0 100% 0)" }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              >
                <div className="absolute inset-0 flex items-end justify-center gap-0 px-8 pb-24">
                  {list.slice(0, 3).map((p, i) => (
                    <motion.div
                      key={p.slug}
                      className={i === 1 ? "z-10 h-[62%] -mx-6" : "h-[48%] opacity-85"}
                      initial={{ y: 60, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.35 + i * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <BottleArt product={p} className="h-full w-auto" />
                    </motion.div>
                  ))}
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8 text-ivory">
                  <p className="font-display text-3xl italic">{fam.line}</p>
                  <p className="eyebrow text-ivory/60">{list.length} fragancias</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
