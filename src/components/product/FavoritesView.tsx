"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { products } from "@/lib/products";
import { useShop, useHydrated } from "@/lib/store";
import { ProductCard } from "./ProductCard";

export function FavoritesView() {
  const hydrated = useHydrated();
  const favorites = useShop((s) => s.favorites);
  const list = hydrated ? products.filter((p) => favorites.includes(p.slug)) : [];

  return (
    <section className="min-h-[80svh] bg-ivory px-5 pt-[calc(var(--header-total)+3.5rem)] pb-28 md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <p className="eyebrow text-ash">Tu colección privada</p>
        <h1 className="display mt-4 text-6xl md:text-[7.5rem]">Favoritos</h1>
        {!hydrated ? (
          <div className="mt-16 h-64" />
        ) : list.length === 0 ? (
          <div className="mt-16 max-w-lg">
            <p className="font-display text-3xl font-light">Aún no has guardado ninguna fragancia.</p>
            <p className="mt-4 text-ash">Pulsa el corazón en cualquier perfume para reunirlos aquí. Se conservan en este dispositivo.</p>
            <Link href="/coleccion" className="btn btn-ink mt-10">
              Explorar la colección
            </Link>
          </div>
        ) : (
          <>
            <p className="mt-6 text-[13px] text-ash">
              {list.length} {list.length === 1 ? "fragancia guardada" : "fragancias guardadas"}
            </p>
            <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {list.map((p) => (
                  <motion.li key={p.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                    <ProductCard product={p} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
