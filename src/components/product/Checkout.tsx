"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Lock } from "lucide-react";
import { getProduct } from "@/lib/products";
import { useShop, useHydrated, cartTotals } from "@/lib/store";
import { formatPEN, cn } from "@/lib/format";
import { BottleArt } from "./BottleArt";
import { OrderSummary } from "./OrderSummary";
import { DEMO_NOTICE } from "@/lib/site";

const DEPARTMENTS = [
  "Lima Metropolitana", "Callao", "Amazonas", "Áncash", "Apurímac", "Arequipa", "Ayacucho", "Cajamarca", "Cusco", "Huancavelica",
  "Huánuco", "Ica", "Junín", "La Libertad", "Lambayeque", "Lima Provincias", "Loreto", "Madre de Dios", "Moquegua", "Pasco",
  "Piura", "Puno", "San Martín", "Tacna", "Tumbes", "Ucayali",
];

type Form = {
  email: string;
  name: string;
  phone: string;
  dni: string;
  department: string;
  district: string;
  address: string;
  reference: string;
  method: "estandar" | "express";
  payment: "tarjeta" | "yape" | "contraentrega";
  gift: boolean;
};

const initial: Form = {
  email: "",
  name: "",
  phone: "",
  dni: "",
  department: "Lima Metropolitana",
  district: "",
  address: "",
  reference: "",
  method: "estandar",
  payment: "tarjeta",
  gift: false,
};

const STEPS = ["Contacto", "Envío", "Pago"];

function validate(step: number, f: Form) {
  const e: Partial<Record<keyof Form, string>> = {};
  if (step === 0) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Ingresa un correo válido.";
    if (f.name.trim().length < 3) e.name = "Ingresa tu nombre completo.";
    if (!/^9\d{8}$/.test(f.phone.replace(/\s/g, ""))) e.phone = "Celular peruano de 9 dígitos (empieza con 9).";
    if (!/^\d{8}$/.test(f.dni)) e.dni = "El DNI tiene 8 dígitos.";
  }
  if (step === 1) {
    if (f.district.trim().length < 2) e.district = "Indica tu distrito.";
    if (f.address.trim().length < 5) e.address = "Indica una dirección completa.";
  }
  return e;
}

export function Checkout() {
  const router = useRouter();
  const hydrated = useHydrated();
  const cart = useShop((s) => s.cart);
  const clearCart = useShop((s) => s.clearCart);
  const setLastOrder = useShop((s) => s.setLastOrder);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [processing, setProcessing] = useState(false);

  const province = !["Lima Metropolitana", "Callao"].includes(form.department);
  const totals = cartTotals(cart, form.method, province);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(step, form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    if (step < 2) {
      setStep(step + 1);
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      const id = "NE-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      setLastOrder({
        id,
        name: form.name.split(" ")[0],
        email: form.email,
        total: totals.total,
        items: totals.count,
        district: `${form.district}, ${form.department}`,
        method: form.method === "express" ? "Express" : "Estándar",
        date: new Date().toISOString(),
      });
      clearCart();
      router.push("/checkout/confirmacion");
    }, 1800);
  };

  if (!hydrated) return <div className="min-h-screen bg-ivory" />;

  if (cart.length === 0 && !processing) {
    return (
      <section className="min-h-[80svh] bg-ivory px-5 pt-[calc(var(--header-total)+4rem)] md:px-10">
        <div className="mx-auto max-w-[1300px]">
          <h1 className="display text-6xl md:text-8xl">Checkout</h1>
          <p className="mt-8 font-display text-3xl font-light">No hay productos en tu carrito.</p>
          <Link href="/coleccion" className="btn btn-ink mt-10">
            Explorar la colección
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-ivory px-5 pt-[calc(var(--header-total)+3rem)] pb-28 md:px-10">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="display text-6xl md:text-8xl">Checkout</h1>
          <p className="flex items-center gap-2 text-[11px] tracking-[0.18em] text-ash uppercase">
            <Lock size={13} strokeWidth={1.25} /> Demostración · no se realizan cargos reales
          </p>
        </div>

        <p role="note" className="mt-10 border-l-2 border-brass bg-paper px-4 py-3 text-[13px] text-ash">
          <strong className="font-medium text-noir">Checkout de demostración.</strong> {DEMO_NOTICE} No ingreses datos personales reales.
        </p>

        <ol className="mt-10 grid grid-cols-3 border-y border-noir/10" aria-label="Pasos del checkout">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                disabled={i > step}
                onClick={() => setStep(i)}
                aria-current={i === step ? "step" : undefined}
                className={cn("flex w-full items-center gap-3 py-4 text-left text-[11px] tracking-[0.2em] uppercase", i === step ? "text-noir" : i < step ? "text-ash" : "text-smoke/60")}
              >
                <span className={cn("grid h-6 w-6 place-items-center rounded-full border text-[10px]", i <= step ? "border-noir" : "border-noir/20", i < step && "bg-noir text-ivory")}>
                  {i < step ? <Check size={11} /> : i + 1}
                </span>
                <span className="hidden sm:inline">{s}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1fr_400px]">
          <form onSubmit={next} noValidate className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                {step === 0 && (
                  <fieldset className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                    <legend className="mb-6 font-display text-3xl">¿A quién le escribimos?</legend>
                    <Field id="email" label="Correo electrónico" error={errors.email} className="sm:col-span-2">
                      <input id="f-email" type="email" autoComplete="email" className="field" value={form.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby="e-email" />
                    </Field>
                    <Field id="name" label="Nombre y apellidos" error={errors.name} className="sm:col-span-2">
                      <input id="f-name" autoComplete="name" className="field" value={form.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby="e-name" />
                    </Field>
                    <Field id="phone" label="Celular" error={errors.phone}>
                      <input id="f-phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="9XX XXX XXX" className="field" value={form.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby="e-phone" />
                    </Field>
                    <Field id="dni" label="DNI" error={errors.dni}>
                      <input id="f-dni" inputMode="numeric" maxLength={8} className="field" value={form.dni} onChange={(e) => set("dni", e.target.value.replace(/\D/g, ""))} aria-invalid={!!errors.dni} aria-describedby="e-dni" />
                    </Field>
                  </fieldset>
                )}

                {step === 1 && (
                  <fieldset className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                    <legend className="mb-6 font-display text-3xl">¿Dónde lo recibirás?</legend>
                    <Field id="department" label="Departamento">
                      <select id="f-department" className="field cursor-pointer" value={form.department} onChange={(e) => set("department", e.target.value)}>
                        {DEPARTMENTS.map((d) => (
                          <option key={d}>{d}</option>
                        ))}
                      </select>
                    </Field>
                    <Field id="district" label="Distrito" error={errors.district}>
                      <input id="f-district" autoComplete="address-level3" placeholder="Miraflores" className="field" value={form.district} onChange={(e) => set("district", e.target.value)} aria-invalid={!!errors.district} aria-describedby="e-district" />
                    </Field>
                    <Field id="address" label="Dirección" error={errors.address} className="sm:col-span-2">
                      <input id="f-address" autoComplete="street-address" placeholder="Av. / Calle, número, dpto." className="field" value={form.address} onChange={(e) => set("address", e.target.value)} aria-invalid={!!errors.address} aria-describedby="e-address" />
                    </Field>
                    <Field id="reference" label="Referencia (opcional)" className="sm:col-span-2">
                      <input id="f-reference" className="field" value={form.reference} onChange={(e) => set("reference", e.target.value)} />
                    </Field>
                    <div className="mt-4 grid gap-3 sm:col-span-2" role="radiogroup" aria-label="Método de envío">
                      <Option
                        name="method"
                        checked={form.method === "estandar"}
                        onChange={() => set("method", "estandar")}
                        title="Estándar"
                        desc={province ? "3–5 días hábiles" : "24–48 horas"}
                        aside={cartTotals(cart, "estandar", province).shipping === 0 ? "Gratis" : formatPEN(cartTotals(cart, "estandar", province).shipping)}
                      />
                      <Option
                        name="method"
                        checked={form.method === "express"}
                        onChange={() => set("method", "express")}
                        title="Express"
                        desc={province ? "1–2 días hábiles" : "El mismo día (pedidos antes de las 14:00)"}
                        aside={formatPEN(province ? 45 : 25)}
                      />
                    </div>
                    <label className="mt-2 flex cursor-pointer items-center gap-3 text-[14px] sm:col-span-2">
                      <input type="checkbox" checked={form.gift} onChange={(e) => set("gift", e.target.checked)} className="h-4 w-4 accent-noir" />
                      Empaque de regalo con tarjeta escrita a mano (sin costo)
                    </label>
                  </fieldset>
                )}

                {step === 2 && (
                  <fieldset className="grid gap-3">
                    <legend className="mb-6 font-display text-3xl">Método de pago</legend>
                    <p className="mb-3 border-l-2 border-brass bg-paper px-4 py-3 text-[13px] text-ash">
                      Este es un checkout de demostración: los datos de pago están precargados, son ficticios y no se procesan ni se guardan.
                    </p>
                    <Option name="payment" checked={form.payment === "tarjeta"} onChange={() => set("payment", "tarjeta")} title="Tarjeta de crédito o débito" desc="Visa, Mastercard, American Express (simulado)" />
                    <AnimatePresence initial={false}>
                      {form.payment === "tarjeta" && (
                        <motion.div className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                          <div className="grid grid-cols-2 gap-x-8 gap-y-4 border border-t-0 border-noir/15 px-5 pt-2 pb-6">
                            <Field id="card" label="Número de tarjeta (demo)" className="col-span-2">
                              <input id="f-card" readOnly value="4242 4242 4242 4242" className="field tabular-nums text-ash" />
                            </Field>
                            <Field id="exp" label="Vencimiento (demo)">
                              <input id="f-exp" readOnly value="12 / 30" className="field text-ash" />
                            </Field>
                            <Field id="cvc" label="CVC (demo)">
                              <input id="f-cvc" readOnly value="•••" className="field text-ash" />
                            </Field>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <Option name="payment" checked={form.payment === "yape"} onChange={() => set("payment", "yape")} title="Billetera digital" desc="Pago con QR desde tu app bancaria (simulado)" />
                    <Option name="payment" checked={form.payment === "contraentrega"} onChange={() => set("payment", "contraentrega")} title="Pago contra entrega" desc="Solo Lima Metropolitana y Callao" disabled={province} />
                  </fieldset>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-12 flex items-center justify-between gap-4">
              {step > 0 ? (
                <button type="button" onClick={() => setStep(step - 1)} className="link-line text-[11px] tracking-[0.2em] uppercase">
                  Volver
                </button>
              ) : (
                <Link href="/carrito" className="link-line text-[11px] tracking-[0.2em] uppercase">
                  Volver al carrito
                </Link>
              )}
              <button type="submit" className="btn btn-ink min-w-56" disabled={processing}>
                {processing ? (
                  <span className="flex items-center gap-3">
                    <motion.span className="h-3 w-3 border border-ivory border-t-transparent rounded-full" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} />
                    Procesando
                  </span>
                ) : step < 2 ? (
                  "Continuar"
                ) : (
                  `Confirmar pedido demo · ${formatPEN(totals.total)}`
                )}
              </button>
            </div>
          </form>

          <aside className="h-fit bg-paper p-8 lg:sticky lg:top-28" aria-label="Resumen del pedido">
            <h2 className="font-display text-3xl">Tu pedido</h2>
            <ul className="mt-6 divide-y divide-noir/10 border-y border-noir/10">
              {cart.map((l) => {
                const p = getProduct(l.slug);
                if (!p) return null;
                return (
                  <li key={`${l.slug}-${l.ml}`} className="flex items-center gap-4 py-4">
                    <span className="stage relative block h-16 w-13 shrink-0" style={{ background: p.art.bg, ["--glow" as string]: p.art.glow }}>
                      <BottleArt product={p} reflection={false} className="h-full w-full p-1" />
                      <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-noir text-[10px] text-ivory">{l.qty}</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-lg leading-tight">{p.name}</span>
                      <span className="block text-[12px] text-ash">{l.ml} ml</span>
                    </span>
                    <span className="text-[13px] tabular-nums">{formatPEN((p.sizes.find((s) => s.ml === l.ml)?.price ?? 0) * l.qty)}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6">
              <OrderSummary cart={cart} method={form.method} province={province} shippingKnown={step > 0} />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, error, children, className }: { id: string; label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={`f-${id}`} className="eyebrow text-[10px] text-ash">
        {label}
      </label>
      {children}
      <p id={`e-${id}`} className="mt-1.5 min-h-4 text-[12px] text-[#a4473a]" role={error ? "alert" : undefined}>
        {error}
      </p>
    </div>
  );
}

function Option({
  name,
  checked,
  onChange,
  title,
  desc,
  aside,
  disabled,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  desc: string;
  aside?: string;
  disabled?: boolean;
}) {
  return (
    <label className={cn("flex cursor-pointer items-center gap-4 border px-5 py-4 transition-colors", checked ? "border-noir" : "border-noir/15 hover:border-noir/40", disabled && "cursor-not-allowed opacity-40")}>
      <input type="radio" name={name} checked={checked} onChange={onChange} disabled={disabled} className="peer sr-only" />
      <span className={cn("grid h-4 w-4 shrink-0 place-items-center rounded-full border peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2", checked ? "border-noir" : "border-noir/30")}>
        {checked && <span className="h-2 w-2 rounded-full bg-noir" />}
      </span>
      <span className="flex-1">
        <span className="block text-[14px]">{title}</span>
        <span className="block text-[12px] text-ash">{desc}</span>
      </span>
      {aside && <span className="text-[13px] tabular-nums">{aside}</span>}
    </label>
  );
}
