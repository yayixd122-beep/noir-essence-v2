"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useEffect } from "react";
import { useShop, useUI, cartTotals } from "@/lib/store";
import { FREE_SHIPPING_FROM } from "@/lib/products";
import { formatPEN } from "@/lib/format";
import { CartLineItem } from "@/components/product/CartLineItem";

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const setOpen = useUI((s) => s.setCartOpen);
  const cart = useShop((s) => s.cart);
  const { subtotal, count } = cartTotals(cart);
  const remaining = Math.max(0, FREE_SHIPPING_FROM - subtotal);
  const progress = Math.min(1, subtotal / FREE_SHIPPING_FROM);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-noir/50 backdrop-blur-[2px]"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            aria-hidden
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compras"
            className="fixed inset-y-0 right-0 z-[75] flex w-full max-w-[460px] flex-col bg-paper text-noir"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between border-b border-noir/10 px-6 py-5">
              <h2 className="font-display text-2xl">
                Tu selección <span className="text-base text-smoke tabular-nums">({count})</span>
              </h2>
              <button type="button" onClick={close} className="-mr-2 p-2" aria-label="Cerrar carrito" autoFocus>
                <X size={20} strokeWidth={1.25} />
              </button>
            </div>

            {cart.length > 0 && (
              <div className="border-b border-noir/10 px-6 py-4">
                <p className="text-[12px] text-ash">
                  {remaining > 0 ? (
                    <>
                      Te faltan <strong className="font-medium text-noir">{formatPEN(remaining)}</strong> para el envío gratuito.
                    </>
                  ) : (
                    "Tu pedido viaja con envío gratuito."
                  )}
                </p>
                <div className="mt-2 h-px w-full bg-noir/10">
                  <div className="h-px bg-noir transition-[width] duration-700 ease-[var(--ease-lux)]" style={{ width: `${progress * 100}%` }} />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6" data-lenis-prevent>
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-3xl font-light">Tu selección está vacía</p>
                  <p className="mt-3 max-w-xs text-[13px] text-ash">Toda gran historia empieza con un aroma. Descubre la colección.</p>
                  <Link href="/coleccion" onClick={close} className="btn btn-ink mt-8">
                    Explorar la colección
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-noir/10">
                  {cart.map((l) => (
                    <li key={`${l.slug}-${l.ml}`}>
                      <CartLineItem line={l} onNavigate={close} />
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-noir/10 px-6 py-6">
                <div className="flex items-baseline justify-between">
                  <span className="eyebrow">Subtotal</span>
                  <span className="font-display text-2xl tabular-nums">{formatPEN(subtotal)}</span>
                </div>
                <p className="mt-1 text-[11px] text-smoke">IGV incluido. Envío calculado en el checkout.</p>
                <div className="mt-5 grid gap-2">
                  <Link href="/checkout" onClick={close} className="btn btn-ink w-full">
                    Finalizar compra
                  </Link>
                  <Link href="/carrito" onClick={close} className="btn btn-ghost-light w-full">
                    Ver carrito
                  </Link>
                </div>
                <p className="mt-3 text-center text-[11px] text-smoke">Checkout de demostración · sin pagos reales</p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
