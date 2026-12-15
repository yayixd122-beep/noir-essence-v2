"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useUI } from "@/lib/store";
import { products, FAMILIES, minPrice } from "@/lib/products";
import { searchProducts } from "@/lib/search";
import { formatPEN } from "@/lib/format";
import { BottleArt } from "@/components/product/BottleArt";

const SUGGESTIONS = ["Vainilla", "Ámbar", "Lattafa", "Cítrico", "Tabaco", "Canela"];

export function SearchOverlay() {
  const open = useUI((s) => s.searchOpen);
  const setOpen = useUI((s) => s.setSearchOpen);
  const router = useRouter();
  const [q, setQ] = useState("");

  const results = useMemo(() => (q.trim() ? searchProducts(products, q).slice(0, 6) : products.filter((p) => p.featured).slice(0, 4)), [q]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const close = () => {
    setOpen(false);
    setQ("");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    close();
    router.push(q.trim() ? `/coleccion?q=${encodeURIComponent(q.trim())}` : "/coleccion");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Buscar perfumes"
          className="grain fixed inset-0 z-[90] overflow-x-hidden overflow-y-auto bg-noir/97 text-ivory backdrop-blur-xl"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto max-w-6xl px-5 pt-6 pb-16 md:px-10">
            <div className="flex items-center justify-between">
              <span className="eyebrow text-ivory/50">Buscar en la casa</span>
              <button type="button" onClick={close} className="-mr-2 p-2" aria-label="Cerrar búsqueda">
                <X size={22} strokeWidth={1.25} />
              </button>
            </div>
            <motion.form
              onSubmit={submit}
              className="mt-12 flex items-center gap-4 border-b border-ivory/25 pb-4 transition-colors focus-within:border-ivory md:mt-20"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              role="search"
            >
              <Search size={26} strokeWidth={1} className="shrink-0 text-ivory/50" />
              <label htmlFor="global-search" className="sr-only">
                Perfume, marca o nota olfativa
              </label>
              <input
                id="global-search"
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Un perfume, una casa, una nota…"
                className="w-full bg-transparent font-display text-3xl font-light placeholder:text-ivory/30 focus:outline-none md:text-6xl"
                autoComplete="off"
              />
              <button type="submit" className="shrink-0 p-2" aria-label="Ver todos los resultados">
                <ArrowRight size={24} strokeWidth={1} />
              </button>
            </motion.form>

            <div className="mt-6 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQ(s)}
                  className="border border-ivory/20 px-4 py-2 text-[11px] tracking-[0.2em] uppercase transition-colors hover:border-ivory hover:bg-ivory hover:text-noir"
                >
                  {s}
                </button>
              ))}
            </div>

            <p className="eyebrow mt-14 text-ivory/50" aria-live="polite">
              {q.trim() ? `${results.length ? results.length : "Sin"} resultado${results.length === 1 ? "" : "s"}` : "Selección de la casa"}
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
              {results.map((p) => (
                <li key={p.slug} className="border border-ivory/10">
                  <Link href={`/perfume/${p.slug}`} onClick={close} className="group flex items-center gap-4 p-4 transition-colors hover:bg-noir-3">
                    <span className="stage block h-24 w-20 shrink-0" style={{ background: p.art.bg, ["--glow" as string]: p.art.glow }}>
                      <BottleArt product={p} reflection={false} className="h-full w-full p-1 transition-transform duration-700 group-hover:-translate-y-1" />
                    </span>
                    <span className="min-w-0">
                      <span className="eyebrow block truncate text-ivory/50">{p.brand}</span>
                      <span className="block truncate font-display text-xl">{p.name}</span>
                      <span className="block text-[12px] text-ivory/60">
                        {FAMILIES[p.family].label} · desde {formatPEN(minPrice(p))}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {q.trim() && results.length === 0 && (
              <p className="mt-8 max-w-md font-display text-2xl text-ivory/70">
                Ningún aroma responde a «{q}». Prueba con una nota como vainilla, ámbar o bergamota.
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
