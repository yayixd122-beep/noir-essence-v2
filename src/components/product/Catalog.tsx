"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products, FAMILIES, GENDERS, HOUSES, minPrice, type Family, type Gender, type House, type Product } from "@/lib/products";
import { searchProducts } from "@/lib/search";
import { cn } from "@/lib/format";
import { ProductCard } from "./ProductCard";

const PRICE_RANGES = [
  { key: "hasta-250", label: "Hasta S/ 250", test: (n: number) => n <= 250 },
  { key: "250-600", label: "S/ 250 — S/ 600", test: (n: number) => n > 250 && n <= 600 },
  { key: "600-1500", label: "S/ 600 — S/ 1 500", test: (n: number) => n > 600 && n <= 1500 },
  { key: "mas-1500", label: "Más de S/ 1 500", test: (n: number) => n > 1500 },
];

const SORTS = [
  { key: "destacados", label: "Destacados" },
  { key: "precio-asc", label: "Precio: menor a mayor" },
  { key: "precio-desc", label: "Precio: mayor a menor" },
  { key: "nombre", label: "Nombre A — Z" },
  { key: "recientes", label: "Lanzamientos recientes" },
];

const CONCENTRATIONS = ["Eau de Parfum", "Eau de Toilette"] as const;

const FAMILY_KEYS = (Object.keys(FAMILIES) as Family[]).filter((k) => products.some((p) => p.family === k));

function sortList(list: Product[], sort: string) {
  const copy = [...list];
  switch (sort) {
    case "precio-asc":
      return copy.sort((a, b) => minPrice(a) - minPrice(b));
    case "precio-desc":
      return copy.sort((a, b) => minPrice(b) - minPrice(a));
    case "nombre":
      return copy.sort((a, b) => a.name.localeCompare(b.name, "es"));
    case "recientes":
      return copy.sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
    default:
      return copy.sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || Number(!!b.badge) - Number(!!a.badge));
  }
}

export function Catalog() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const urlQ = sp.get("q") ?? "";
  const [q, setQ] = useState(urlQ);
  const [prevUrlQ, setPrevUrlQ] = useState(urlQ);
  if (urlQ !== prevUrlQ) {
    setPrevUrlQ(urlQ);
    setQ(urlQ);
  }
  const [panel, setPanel] = useState(false);

  const familiaParam = sp.get("familia") ?? "";
  const families = useMemo(() => familiaParam.split(",").filter((f): f is Family => f in FAMILIES), [familiaParam]);
  const gender = (sp.get("genero") ?? "") as Gender | "";
  const house = (sp.get("casa") ?? "") as House | "";
  const price = sp.get("precio") ?? "";
  const conc = sp.get("concentracion") ?? "";
  const sort = sp.get("orden") ?? "destacados";

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    const s = next.toString();
    router.replace(s ? `${pathname}?${s}` : pathname, { scroll: false });
  };

  // Debounced sync of the text query to the URL (shareable searches).
  useEffect(() => {
    if (q === urlQ) return;
    const t = setTimeout(() => {
      const next = new URLSearchParams(window.location.search);
      if (q.trim()) next.set("q", q.trim());
      else next.delete("q");
      const s = next.toString();
      router.replace(s ? `${pathname}?${s}` : pathname, { scroll: false });
    }, 300);
    return () => clearTimeout(t);
  }, [q, urlQ, pathname, router]);

  const results = useMemo(() => {
    let list = searchProducts(products, q);
    if (families.length) list = list.filter((p) => families.includes(p.family));
    if (gender) list = list.filter((p) => p.gender === gender || (gender !== "unisex" && p.gender === "unisex"));
    if (house) list = list.filter((p) => p.house === house);
    if (price) {
      const r = PRICE_RANGES.find((x) => x.key === price);
      if (r) list = list.filter((p) => r.test(minPrice(p)));
    }
    if (conc) list = list.filter((p) => p.concentration === conc);
    return q.trim() && sort === "destacados" ? list : sortList(list, sort);
  }, [q, families, gender, house, price, conc, sort]);

  const toggleFamily = (f: Family) => {
    const set = new Set(families);
    if (set.has(f)) set.delete(f);
    else set.add(f);
    update({ familia: [...set].join(",") || null });
  };

  const chips: { label: string; clear: () => void }[] = [
    ...families.map((f) => ({ label: FAMILIES[f]?.label ?? f, clear: () => toggleFamily(f) })),
    ...(gender ? [{ label: GENDERS[gender], clear: () => update({ genero: null }) }] : []),
    ...(house ? [{ label: HOUSES[house], clear: () => update({ casa: null }) }] : []),
    ...(price ? [{ label: PRICE_RANGES.find((r) => r.key === price)?.label ?? price, clear: () => update({ precio: null }) }] : []),
    ...(conc ? [{ label: conc, clear: () => update({ concentracion: null }) }] : []),
    ...(urlQ ? [{ label: `«${urlQ}»`, clear: () => setQ("") }] : []),
  ];

  const title = house ? HOUSES[house] : gender ? (gender === "masculino" ? "Para él" : gender === "femenino" ? "Para ella" : "Unisex") : families.length === 1 ? FAMILIES[families[0]].label : "La colección";

  const clearAll = () => {
    setQ("");
    router.replace(pathname, { scroll: false });
  };

  const filters = (
    <div className="space-y-10">
      <FilterGroup title="Familia olfativa">
        {FAMILY_KEYS.map((f) => (
          <Check key={f} checked={families.includes(f)} onChange={() => toggleFamily(f)} label={FAMILIES[f].label} count={products.filter((p) => p.family === f).length} />
        ))}
      </FilterGroup>
      <FilterGroup title="Para">
        {(Object.keys(GENDERS) as Gender[]).map((g) => (
          <Radio key={g} name="genero" checked={gender === g} onChange={() => update({ genero: gender === g ? null : g })} label={GENDERS[g]} />
        ))}
      </FilterGroup>
      <FilterGroup title="Casa">
        {(Object.keys(HOUSES) as House[]).map((h) => (
          <Radio key={h} name="casa" checked={house === h} onChange={() => update({ casa: house === h ? null : h })} label={HOUSES[h]} />
        ))}
      </FilterGroup>
      <FilterGroup title="Precio">
        {PRICE_RANGES.map((r) => (
          <Radio key={r.key} name="precio" checked={price === r.key} onChange={() => update({ precio: price === r.key ? null : r.key })} label={r.label} />
        ))}
      </FilterGroup>
      <FilterGroup title="Concentración">
        {CONCENTRATIONS.map((c) => (
          <Radio key={c} name="concentracion" checked={conc === c} onChange={() => update({ concentracion: conc === c ? null : c })} label={c} />
        ))}
      </FilterGroup>
    </div>
  );

  return (
    <>
      <header className="px-5 pt-[calc(var(--header-total)+3.5rem)] pb-12 md:px-10 md:pb-16">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-ash">Noir Essence · Catálogo</p>
            <h1 className="display mt-4 text-6xl md:text-[7.5rem]">{title}</h1>
          </div>
          <p className="max-w-sm text-[14px] text-ash">
            Precios referenciales en soles, IGV incluido. Busca por nombre, casa o nota olfativa: vainilla, bergamota, tabaco…
          </p>
        </div>
      </header>

      <div className="sticky top-0 z-30 border-y border-noir/10 bg-ivory/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center gap-4 px-5 md:px-10">
          <button type="button" onClick={() => setPanel(true)} className="flex shrink-0 items-center gap-2 py-4 text-[11px] tracking-[0.22em] uppercase lg:hidden" aria-haspopup="dialog">
            <SlidersHorizontal size={15} strokeWidth={1.25} /> Filtros{chips.length ? ` (${chips.length})` : ""}
          </button>
          <div className="flex flex-1 items-center gap-3 border-l border-noir/10 pl-4 lg:border-0 lg:pl-0" role="search">
            <Search size={16} strokeWidth={1.25} className="text-smoke" />
            <label htmlFor="catalog-search" className="sr-only">
              Buscar en la colección
            </label>
            <input
              id="catalog-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar perfume, marca o nota"
              className="w-full bg-transparent py-4 text-[14px] placeholder:text-smoke focus:outline-none"
              autoComplete="off"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Borrar búsqueda" className="p-1 text-smoke hover:text-noir">
                <X size={15} strokeWidth={1.25} />
              </button>
            )}
          </div>
          <label className="hidden shrink-0 items-center gap-2 text-[11px] tracking-[0.18em] uppercase sm:flex">
            <span className="text-smoke">Ordenar</span>
            <select value={sort} onChange={(e) => update({ orden: e.target.value === "destacados" ? null : e.target.value })} className="cursor-pointer bg-transparent py-4 tracking-normal normal-case focus:outline-none">
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 pt-10 pb-28 md:px-10 lg:grid-cols-[230px_1fr]">
        <aside className="hidden lg:block" aria-label="Filtros">
          <div className="sticky top-24">{filters}</div>
        </aside>

        <div>
          <div className="flex min-h-9 flex-wrap items-center gap-2">
            <p className="mr-4 text-[12px] text-ash" aria-live="polite">
              <span className="tabular-nums text-noir">{results.length}</span> {results.length === 1 ? "fragancia" : "fragancias"}
            </p>
            {chips.map((c) => (
              <button key={c.label} type="button" onClick={c.clear} className="flex items-center gap-2 border border-noir/20 px-3 py-1.5 text-[11px] tracking-[0.08em] transition-colors hover:border-noir" aria-label={`Quitar filtro ${c.label}`}>
                {c.label} <X size={11} strokeWidth={1.5} />
              </button>
            ))}
            {chips.length > 1 && (
              <button type="button" onClick={clearAll} className="link-line ml-2 text-[11px] tracking-[0.15em] uppercase">
                Limpiar todo
              </button>
            )}
            <label className="ml-auto flex items-center gap-2 text-[11px] sm:hidden">
              <span className="sr-only">Ordenar</span>
              <select value={sort} onChange={(e) => update({ orden: e.target.value === "destacados" ? null : e.target.value })} className="bg-transparent py-1 focus:outline-none">
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {results.length === 0 ? (
            <div className="flex flex-col items-start py-24">
              <p className="display text-5xl">Ningún aroma coincide.</p>
              <p className="mt-4 max-w-md text-ash">Prueba con menos filtros o busca una nota distinta: ámbar, vainilla, cítrico.</p>
              <button type="button" onClick={clearAll} className="btn btn-ink mt-8">
                Ver toda la colección
              </button>
            </div>
          ) : (
            <motion.ul layout className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 2xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {results.map((p) => (
                  <motion.li
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProductCard product={p} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </div>

      <AnimatePresence>
        {panel && (
          <>
            <motion.div className="fixed inset-0 z-[70] bg-noir/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPanel(false)} aria-hidden />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filtros"
              className="fixed inset-x-0 bottom-0 z-[75] flex max-h-[85svh] flex-col bg-paper"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="flex items-center justify-between border-b border-noir/10 px-5 py-4">
                <span className="font-display text-2xl">Filtros</span>
                <button type="button" onClick={() => setPanel(false)} aria-label="Cerrar filtros" className="-mr-2 p-2" autoFocus>
                  <X size={20} strokeWidth={1.25} />
                </button>
              </div>
              <div className="overflow-y-auto px-5 py-8" data-lenis-prevent>
                {filters}
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-noir/10 p-4">
                <button type="button" className="btn btn-ghost-light" onClick={clearAll}>
                  Limpiar
                </button>
                <button type="button" className="btn btn-ink" onClick={() => setPanel(false)}>
                  Ver {results.length}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="eyebrow mb-4 text-noir">{title}</legend>
      <div className="space-y-1">{children}</div>
    </fieldset>
  );
}

function Check({ checked, onChange, label, count }: { checked: boolean; onChange: () => void; label: string; count?: number }) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 py-1.5 text-[14px]">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className={cn("grid h-3.5 w-3.5 place-items-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2", checked ? "border-noir bg-noir" : "border-noir/35 group-hover:border-noir")}>
        {checked && <span className="h-1 w-1 bg-ivory" />}
      </span>
      <span className={checked ? "text-noir" : "text-ash group-hover:text-noir"}>{label}</span>
      {count !== undefined && <span className="ml-auto text-[11px] tabular-nums text-smoke">{count}</span>}
    </label>
  );
}

function Radio({ checked, onChange, label, name }: { checked: boolean; onChange: () => void; label: string; name: string }) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 py-1.5 text-[14px]">
      <input type="checkbox" name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className={cn("grid h-3.5 w-3.5 place-items-center rounded-full border transition-colors peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2", checked ? "border-noir" : "border-noir/35 group-hover:border-noir")}>
        {checked && <span className="h-1.5 w-1.5 rounded-full bg-noir" />}
      </span>
      <span className={checked ? "text-noir" : "text-ash group-hover:text-noir"}>{label}</span>
    </label>
  );
}
