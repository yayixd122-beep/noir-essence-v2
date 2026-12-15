import type { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export function Related({ products, title = "También podría seducirte" }: { products: Product[]; title?: string }) {
  return (
    <section className="bg-ivory px-5 py-24 md:px-10 md:py-32" aria-labelledby="related-title">
      <div className="mx-auto max-w-[1600px]">
        <h2 id="related-title" className="display text-5xl md:text-6xl">
          {title}
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
