"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { getProduct } from "@/lib/products";
import { useShop, type CartLine } from "@/lib/store";
import { formatPEN } from "@/lib/format";
import { BottleArt } from "./BottleArt";
import { QtyStepper } from "@/components/ui/QtyStepper";

export function CartLineItem({ line, onNavigate, large }: { line: CartLine; onNavigate?: () => void; large?: boolean }) {
  const p = getProduct(line.slug);
  const setQty = useShop((s) => s.setQty);
  const remove = useShop((s) => s.removeFromCart);
  if (!p) return null;
  const price = p.sizes.find((s) => s.ml === line.ml)?.price ?? 0;
  return (
    <div className="flex gap-4 py-5">
      <Link
        href={`/perfume/${p.slug}`}
        onClick={onNavigate}
        className={`stage block shrink-0 ${large ? "h-36 w-28" : "h-28 w-22"}`}
        style={{ background: p.art.bg, ["--glow" as string]: p.art.glow }}
        aria-label={`${p.brand} ${p.name}`}
      >
        <BottleArt product={p} reflection={false} className="h-full w-full p-1.5" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="eyebrow text-[10px] text-current/55">{p.brand}</p>
            <Link href={`/perfume/${p.slug}`} onClick={onNavigate} className="block truncate font-display text-xl leading-tight">
              {p.name}
            </Link>
            <p className="text-[12px] text-current/60">
              {p.concentration} · {line.ml} ml
            </p>
          </div>
          <button type="button" onClick={() => remove(line.slug, line.ml)} className="-mr-1 p-1 text-current/50 hover:text-current" aria-label={`Quitar ${p.name} del carrito`}>
            <X size={15} strokeWidth={1.25} />
          </button>
        </div>
        <div className="mt-auto flex items-end justify-between pt-3">
          <QtyStepper value={line.qty} min={1} label={p.name} onChange={(v) => setQty(line.slug, line.ml, v)} />
          <span className="text-[14px] tabular-nums">{formatPEN(price * line.qty)}</span>
        </div>
      </div>
    </div>
  );
}
