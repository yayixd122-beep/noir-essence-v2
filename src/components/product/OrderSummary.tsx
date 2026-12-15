"use client";

import { FREE_SHIPPING_FROM } from "@/lib/products";
import { cartTotals, type CartLine } from "@/lib/store";
import { formatPEN } from "@/lib/format";

export function OrderSummary({
  cart,
  method = "estandar",
  province = false,
  shippingKnown = false,
}: {
  cart: CartLine[];
  method?: "estandar" | "express";
  province?: boolean;
  shippingKnown?: boolean;
}) {
  const t = cartTotals(cart, method, province);
  return (
    <dl className="space-y-3 text-[14px]">
      <div className="flex justify-between">
        <dt className="text-ash">Subtotal ({t.count})</dt>
        <dd className="tabular-nums">{formatPEN(t.subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-ash">Envío</dt>
        <dd className="tabular-nums">{t.shipping === 0 ? "Gratis" : shippingKnown ? formatPEN(t.shipping) : `desde ${formatPEN(t.shipping)}`}</dd>
      </div>
      {t.subtotal < FREE_SHIPPING_FROM && method === "estandar" && (
        <p className="text-[12px] text-smoke">Envío estándar gratuito desde {formatPEN(FREE_SHIPPING_FROM)}.</p>
      )}
      <div className="flex items-baseline justify-between border-t border-noir/10 pt-4">
        <dt className="eyebrow">Total</dt>
        <dd className="font-display text-3xl tabular-nums">{formatPEN(t.total)}</dd>
      </div>
      <p className="text-right text-[11px] text-smoke">Incluye IGV de {formatPEN(t.igv)}</p>
    </dl>
  );
}
