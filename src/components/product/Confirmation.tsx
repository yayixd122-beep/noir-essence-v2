"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useShop, useHydrated } from "@/lib/store";
import { formatPEN } from "@/lib/format";

const ease = [0.22, 1, 0.36, 1] as const;

export function Confirmation() {
  const hydrated = useHydrated();
  const order = useShop((s) => s.lastOrder);

  if (!hydrated) return <div className="min-h-screen bg-noir" />;

  return (
    <section className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-noir px-5 pt-[var(--header-total)] pb-20 text-ivory md:px-10">
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(176,143,94,0.22), transparent 60%)" }}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.4, ease }}
      />
      <div className="relative mx-auto w-full max-w-4xl text-center">
        {order ? (
          <>
            <motion.p className="eyebrow text-brass" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              Pedido {order.id}
            </motion.p>
            <motion.h1 className="display mt-6 text-6xl md:text-[8rem]" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.2, ease }}>
              Gracias, <em>{order.name}.</em>
            </motion.h1>
            <motion.p className="mx-auto mt-8 max-w-lg text-ivory/65" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}>
              Tu selección ya está siendo preparada en nuestro atelier. Enviamos la confirmación a {order.email} (simulado).
              <span className="mt-3 block text-[12px] tracking-[0.12em] text-brass-soft uppercase">Pedido de demostración · no se realizó ningún cargo</span>
            </motion.p>
            <motion.dl
              className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-px bg-ivory/10 text-left md:grid-cols-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1, ease }}
            >
              {[
                ["Total", formatPEN(order.total)],
                ["Artículos", String(order.items)],
                ["Envío", order.method],
                ["Destino", order.district],
              ].map(([k, v]) => (
                <div key={k} className="bg-noir p-5">
                  <dt className="eyebrow text-[10px] text-ivory/45">{k}</dt>
                  <dd className="mt-2 truncate font-display text-xl">{v}</dd>
                </div>
              ))}
            </motion.dl>
          </>
        ) : (
          <>
            <h1 className="display text-6xl md:text-8xl">Sin pedidos recientes</h1>
            <p className="mt-6 text-ivory/60">Cuando completes una compra, verás aquí su confirmación.</p>
          </>
        )}
        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/coleccion" className="btn btn-ghost-dark">
            Seguir explorando
          </Link>
          <Link href="/" className="btn btn-ghost-dark border-ivory/30">
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}
