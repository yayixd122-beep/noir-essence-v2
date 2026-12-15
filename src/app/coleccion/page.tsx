import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/product/Catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "La colección — Perfumes de diseñador, nicho y árabes",
  description:
    "Explora 14 perfumes de alta gama: Bharara King, Versace Eros, Lattafa Khamrah, Baccarat Rouge 540 y más. Filtra por familia olfativa, precio y casa.",
  alternates: { canonical: "/coleccion" },
};

/** Server-rendered grid shown while search params resolve on the client (also what crawlers see). */
function CatalogFallback() {
  return (
    <>
      <header className="px-5 pt-[calc(var(--header-total)+3.5rem)] pb-12 md:px-10 md:pb-16">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow text-ash">Noir Essence · Catálogo</p>
          <h1 className="display mt-4 text-6xl md:text-[7.5rem]">La colección</h1>
        </div>
      </header>
      <div className="h-[58px] border-y border-noir/10" />
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 pt-10 pb-28 md:px-10 lg:grid-cols-[230px_1fr]">
        <div className="hidden lg:block" />
        <ul className="mt-17 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 2xl:grid-cols-4">
          {products.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default function CollectionPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <Catalog />
    </Suspense>
  );
}
