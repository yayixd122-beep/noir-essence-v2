"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { type Product, FAMILIES, minPrice } from "@/lib/products";
import { useShop, useUI } from "@/lib/store";
import { formatPEN, cn } from "@/lib/format";
import { BottleArt } from "./BottleArt";
import { FavoriteButton } from "./FavoriteButton";

export function ProductCard({ product: p, index, tone = "light", className }: { product: Product; index?: number; tone?: "light" | "dark"; className?: string }) {
  const add = useShop((s) => s.addToCart);
  const { notify, setCartOpen } = useUI();
  const size = p.sizes[p.sizes.length > 1 ? 1 : 0];
  const dark = tone === "dark";

  return (
    <article className={cn("group relative", className)} data-cursor="Ver">
      <div className="relative">
        <Link href={`/perfume/${p.slug}`} className="block" aria-label={`${p.brand} ${p.name}, desde ${formatPEN(minPrice(p))}`}>
          <div className="stage stage-sheen aspect-[4/5]" style={{ background: p.art.bg, ["--glow" as string]: p.art.glow }}>
            <BottleArt product={p} className="absolute inset-0 m-auto h-[82%] w-full translate-y-[4%] transition-transform duration-[1.2s] ease-[var(--ease-lux)] group-hover:-translate-y-[1%] group-hover:scale-[1.03]" />
            {typeof index === "number" && (
              <span className="absolute left-4 top-4 font-display text-sm text-white/60 italic">№ {String(index + 1).padStart(2, "0")}</span>
            )}
            {p.badge && (
              <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate bg-ivory/95 px-2 py-1 text-[9px] tracking-[0.16em] text-noir uppercase md:bottom-4 md:left-4 md:px-2.5 md:tracking-[0.22em]">
                {p.badge}
              </span>
            )}
          </div>
        </Link>
        <FavoriteButton slug={p.slug} name={p.name} className="absolute right-2 top-2 z-10 grid h-9 w-9 place-items-center bg-black/15 text-white backdrop-blur-sm transition-colors hover:bg-black/35 md:right-3 md:top-3" />
        <button
          type="button"
          onClick={() => {
            add(p.slug, size.ml);
            notify(`${p.name} · ${size.ml} ml añadido`);
            setCartOpen(true);
          }}
          className="absolute right-3 bottom-3 z-10 hidden h-9 items-center gap-2 bg-ivory px-3 text-[10px] tracking-[0.2em] text-noir uppercase opacity-0 transition-all duration-500 group-hover:opacity-100 focus-visible:opacity-100 md:inline-flex"
          aria-label={`Añadir ${p.name} ${size.ml} ml al carrito`}
        >
          <Plus size={12} strokeWidth={1.5} /> Añadir
        </button>
      </div>
      <div className={cn("pt-4", dark ? "text-ivory" : "text-noir")}>
        <p className={cn("eyebrow truncate text-[10px]", dark ? "text-ivory/50" : "text-smoke")}>{p.brand}</p>
        <h3 className="mt-1 font-display text-[1.3rem] leading-tight md:text-[1.45rem]">
          <Link href={`/perfume/${p.slug}`}>{p.name}</Link>
        </h3>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3">
          <p className={cn("text-[12px]", dark ? "text-ivory/55" : "text-ash")}>
            {FAMILIES[p.family].label}
            <span className="hidden sm:inline"> · {p.concentration}</span>
          </p>
          <p className="text-[13px] tabular-nums md:text-[14px]">
            <span className={cn("mr-1 text-[10px] tracking-[0.12em] uppercase", dark ? "text-ivory/50" : "text-smoke")}>desde</span>
            {formatPEN(minPrice(p))}
          </p>
        </div>
      </div>
    </article>
  );
}
