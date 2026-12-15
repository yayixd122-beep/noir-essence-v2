"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform, AnimatePresence } from "motion/react";
import { ChevronDown, Truck, Gift, ShieldCheck } from "lucide-react";
import { type Product, FAMILIES, GENDERS, FREE_SHIPPING_FROM } from "@/lib/products";
import { useShop, useUI } from "@/lib/store";
import { formatPEN, cn } from "@/lib/format";
import { BottleArt } from "./BottleArt";
import { FavoriteButton } from "./FavoriteButton";
import { QtyStepper } from "@/components/ui/QtyStepper";

export function ProductDetail({ product: p }: { product: Product }) {
  const [ml, setMl] = useState(p.sizes[p.sizes.length > 1 ? 1 : 0].ml);
  const [qty, setQty] = useState(1);
  const [view, setView] = useState<"frasco" | "detalle">("frasco");
  const add = useShop((s) => s.addToCart);
  const { notify, setCartOpen } = useUI();
  const price = p.sizes.find((s) => s.ml === ml)!.price;

  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaVisible = useInView(ctaRef, { margin: "0px 0px -10% 0px", initial: true });

  // gentle 3D tilt following the pointer
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 20 });

  const addToCart = () => {
    add(p.slug, ml, qty);
    notify(`${p.name} · ${ml} ml añadido`);
    setCartOpen(true);
  };

  return (
    <section className="bg-ivory pt-[var(--header-total)]">
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[1.25fr_1fr]">
        {/* stage */}
        <div className="lg:sticky lg:top-0 lg:h-screen">
          <div
            className="stage grain relative h-[78svh] lg:h-full"
            style={{ background: `radial-gradient(90% 70% at 50% 45%, ${p.art.bg}, #0b0a09)`, ["--glow" as string]: p.art.glow, perspective: 1200 }}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onPointerLeave={() => {
              mx.set(0);
              my.set(0);
            }}
          >
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="h-[66%]"
                animate={{ scale: view === "detalle" ? 2.1 : 1, y: view === "detalle" ? "-8%" : "0%" }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              >
                <BottleArt product={p} className="h-full w-auto" title={`Frasco de ${p.brand} ${p.name}`} />
              </motion.div>
            </motion.div>
            <div className="absolute left-5 top-5 flex gap-1 md:left-8 md:top-8" role="group" aria-label="Vista del frasco">
              {(["frasco", "detalle"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className={cn("px-3 py-1.5 text-[10px] tracking-[0.22em] uppercase transition-colors", view === v ? "bg-ivory text-noir" : "text-ivory/70 hover:text-ivory")}
                >
                  {v}
                </button>
              ))}
            </div>
            <p className="absolute bottom-6 left-5 font-display text-[9rem] leading-none text-white/[0.06] italic select-none md:left-8 md:text-[14rem]" aria-hidden>
              {p.name.split(" ")[0]}
            </p>
            <p className="absolute right-5 bottom-6 text-[10px] tracking-[0.25em] text-ivory/50 uppercase md:right-8">Ilustración original</p>
          </div>
        </div>

        {/* info */}
        <div className="px-5 py-12 md:px-12 lg:py-20 xl:px-20">
          <nav aria-label="Ruta" className="text-[11px] tracking-[0.12em] text-smoke">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="hover:text-noir">Inicio</Link> /
              </li>
              <li>
                <Link href="/coleccion" className="hover:text-noir">Colección</Link> /
              </li>
              <li>
                <Link href={`/coleccion?familia=${p.family}`} className="hover:text-noir">{FAMILIES[p.family].label}</Link>
              </li>
            </ol>
          </nav>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
            <p className="eyebrow mt-10 text-ash">{p.brand}</p>
            <h1 className="display mt-3 text-6xl md:text-7xl">{p.name}</h1>
            <p className="mt-3 text-[13px] text-ash">
              {p.concentration} · {GENDERS[p.gender]} · {FAMILIES[p.family].label}
              {p.year ? ` · ${p.year}` : ""}
            </p>
            <p className="mt-8 max-w-md font-display text-[1.7rem] leading-snug italic">{p.tagline}</p>
          </motion.div>

          <div className="mt-10 flex items-baseline gap-3">
            <AnimatePresence mode="wait">
              <motion.span key={price} className="font-display text-4xl tabular-nums" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
                {formatPEN(price)}
              </motion.span>
            </AnimatePresence>
            <span className="text-[11px] tracking-[0.15em] text-smoke uppercase">Precio referencial · IGV incl.</span>
          </div>

          <fieldset className="mt-8">
            <legend className="eyebrow mb-3 text-ash">Tamaño</legend>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <label key={s.ml} className={cn("relative cursor-pointer border px-5 py-3 text-center transition-colors", s.ml === ml ? "border-noir bg-noir text-ivory" : "border-noir/20 hover:border-noir")}>
                  <input type="radio" name="size" value={s.ml} checked={s.ml === ml} onChange={() => setMl(s.ml)} className="sr-only" />
                  <span className="block text-[14px]">{s.ml} ml</span>
                  <span className={cn("block text-[11px] tabular-nums", s.ml === ml ? "text-ivory/70" : "text-smoke")}>{formatPEN(s.price)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div ref={ctaRef} className="mt-8 flex items-stretch gap-3">
            <QtyStepper value={qty} min={1} onChange={setQty} label={p.name} className="h-auto" />
            <button type="button" onClick={addToCart} className="btn btn-ink flex-1">
              Añadir al carrito — {formatPEN(price * qty)}
            </button>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <FavoriteButton slug={p.slug} name={p.name} withLabel className="py-2" />
            <span className="flex items-center gap-2 text-[11px] tracking-[0.15em] text-ash uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" /> En stock · Lima
            </span>
          </div>

          <ul className="mt-10 grid gap-4 border-y border-noir/10 py-6 text-[13px] text-ash">
            <li className="flex items-center gap-3">
              <Truck size={16} strokeWidth={1.25} className="text-noir" /> Envío gratuito desde {formatPEN(FREE_SHIPPING_FROM)} · 24–48 h en Lima
            </li>
            <li className="flex items-center gap-3">
              <Gift size={16} strokeWidth={1.25} className="text-noir" /> Empaque artesanal y dos muestras de cortesía
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck size={16} strokeWidth={1.25} className="text-noir" /> Producto original, sellado y con lote verificable
            </li>
          </ul>

          <div className="mt-4">
            <Accordion title="La historia" defaultOpen>
              <p>{p.description}</p>
            </Accordion>
            <Accordion title="Carácter">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
                <Meter label="Duración" value={p.longevity} />
                <Meter label="Estela" value={p.sillage} />
                <div>
                  <dt className="eyebrow text-[10px] text-smoke">Temporada</dt>
                  <dd className="mt-1 text-noir">{p.seasons.join(", ")}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[10px] text-smoke">Momento</dt>
                  <dd className="mt-1 text-noir">{p.moment}</dd>
                </div>
                {p.perfumer && (
                  <div>
                    <dt className="eyebrow text-[10px] text-smoke">Perfumista</dt>
                    <dd className="mt-1 text-noir">{p.perfumer}</dd>
                  </div>
                )}
              </dl>
            </Accordion>
            <Accordion title="Envíos y devoluciones">
              <p>Lima Metropolitana: 24–48 h (S/ 15, gratis desde {formatPEN(FREE_SHIPPING_FROM)}). Regiones: 3–5 días hábiles. Cambios dentro de los 7 días con el sello intacto.</p>
            </Accordion>
          </div>
        </div>
      </div>

      {/* mobile sticky CTA */}
      <AnimatePresence>
        {!ctaVisible && (
          <motion.div
            className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-noir/10 bg-ivory/95 px-4 py-3 backdrop-blur-md lg:hidden"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-lg leading-tight">{p.name}</p>
              <p className="text-[12px] text-ash tabular-nums">{ml} ml · {formatPEN(price)}</p>
            </div>
            <button type="button" onClick={addToCart} className="btn btn-ink min-h-11 px-5">
              Añadir
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Accordion({ title, children, defaultOpen }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="border-b border-noir/10">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center justify-between py-5 text-left">
        <span className="text-[12px] tracking-[0.22em] uppercase">{title}</span>
        <ChevronDown size={16} strokeWidth={1.25} className={cn("transition-transform duration-500", open && "rotate-180")} />
      </button>
      <div className={cn("grid transition-[grid-template-rows] duration-500 ease-[var(--ease-lux)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <div className="pb-6 text-[14px] leading-relaxed text-ash">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt className="eyebrow text-[10px] text-smoke">{label}</dt>
      <dd className="mt-2 flex gap-1" aria-label={`${value} de 5`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={cn("h-[3px] w-6", i <= value ? "bg-noir" : "bg-noir/15")} />
        ))}
      </dd>
    </div>
  );
}
