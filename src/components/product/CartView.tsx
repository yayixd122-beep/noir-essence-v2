"use client";

import Link from "next/link";
import { useShop, useHydrated } from "@/lib/store";
import { CartLineItem } from "./CartLineItem";
import { OrderSummary } from "./OrderSummary";

export function CartView() {
  const hydrated = useHydrated();
  const cart = useShop((s) => s.cart);
  const clear = useShop((s) => s.clearCart);

  return (
    <section className="min-h-[80svh] bg-ivory px-5 pt-[calc(var(--header-total)+3.5rem)] pb-28 md:px-10">
      <div className="mx-auto max-w-[1300px]">
        <p className="eyebrow text-ash">Tu selección</p>
        <h1 className="display mt-4 text-6xl md:text-[7.5rem]">Carrito</h1>
        {!hydrated ? (
          <div className="mt-16 h-64" />
        ) : cart.length === 0 ? (
          <div className="mt-16 max-w-lg">
            <p className="font-display text-3xl font-light">Tu carrito espera su primer aroma.</p>
            <Link href="/coleccion" className="btn btn-ink mt-10">
              Explorar la colección
            </Link>
          </div>
        ) : (
          <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_380px]">
            <div>
              <ul className="divide-y divide-noir/10 border-y border-noir/10">
                {cart.map((l) => (
                  <li key={`${l.slug}-${l.ml}`}>
                    <CartLineItem line={l} large />
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex justify-between text-[11px] tracking-[0.18em] uppercase">
                <Link href="/coleccion" className="link-line">
                  Seguir explorando
                </Link>
                <button type="button" onClick={clear} className="link-line text-ash">
                  Vaciar carrito
                </button>
              </div>
            </div>
            <aside className="h-fit bg-paper p-8 lg:sticky lg:top-28" aria-label="Resumen del pedido">
              <h2 className="font-display text-3xl">Resumen</h2>
              <div className="mt-6">
                <OrderSummary cart={cart} />
              </div>
              <Link href="/checkout" className="btn btn-ink mt-8 w-full">
                Finalizar compra
              </Link>
              <p className="mt-4 text-center text-[11px] text-smoke">Checkout simulado · no se realizan cargos</p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
