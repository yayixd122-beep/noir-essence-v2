"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { products, type Product } from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";

const TABS: { key: string; label: string; filter: (p: Product) => boolean }[] = [
  { key: "deseados", label: "Los más deseados", filter: (p) => !!p.badge },
  { key: "el", label: "Para él", filter: (p) => p.gender === "masculino" },
  { key: "ella", label: "Para ella", filter: (p) => p.gender !== "masculino" },
  { key: "arabe", label: "Perfumería árabe", filter: (p) => p.house === "arabe" },
  { key: "nicho", label: "Nicho", filter: (p) => p.house === "nicho" },
];

export function Selection() {
  const [tab, setTab] = useState(TABS[0].key);
  const current = TABS.find((t) => t.key === tab)!;
  const list = products.filter(current.filter).slice(0, 4);

  return (
    <section className="bg-ivory px-5 py-28 md:px-10 md:py-36" aria-labelledby="sel-title">
      <div className="mx-auto max-w-[1500px]">
        <h2 id="sel-title" className="display text-center text-5xl md:text-7xl">
          La selección
        </h2>
        <div className="no-scrollbar mt-10 flex justify-start gap-8 overflow-x-auto md:justify-center" role="tablist" aria-label="Filtrar selección">
          {TABS.map((t) => (
            <button
              key={t.key}
              role="tab"
              type="button"
              aria-selected={t.key === tab}
              onClick={() => setTab(t.key)}
              className={`relative shrink-0 pb-2 text-[13px] tracking-[0.06em] transition-colors ${t.key === tab ? "text-noir" : "text-smoke hover:text-noir"}`}
            >
              {t.label}
              {t.key === tab && <motion.span layoutId="sel-underline" className="absolute inset-x-0 bottom-0 h-px bg-noir" />}
            </button>
          ))}
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4" role="tabpanel">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={`${tab}-${p.slug}`}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="mt-16 text-center">
          <Link href="/coleccion" className="btn btn-ghost-light">
            Ver los 14 perfumes
          </Link>
        </div>
      </div>
    </section>
  );
}
