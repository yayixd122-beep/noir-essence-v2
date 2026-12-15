import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, getProduct, relatedProducts, minPrice, FAMILIES } from "@/lib/products";
import { SITE_URL } from "@/lib/site";
import { ProductDetail } from "@/components/product/ProductDetail";
import { NotesPyramid } from "@/components/product/NotesPyramid";
import { Related } from "@/components/product/Related";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/perfume/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const title = `${p.brand} ${p.name} ${p.concentration}`;
  const description = `${p.tagline} Notas de salida: ${p.notes.top.join(", ")}. Desde S/ ${minPrice(p)} en Noir Essence, Lima.`;
  return {
    title,
    description,
    alternates: { canonical: `/perfume/${p.slug}` },
    openGraph: { title: `${title} · Noir Essence`, description, type: "website" },
  };
}

export default async function PerfumePage({ params }: PageProps<"/perfume/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.brand} ${p.name}`,
    brand: { "@type": "Brand", name: p.brand },
    description: p.description,
    category: `Perfume · ${FAMILIES[p.family].label}`,
    url: `${SITE_URL}/perfume/${p.slug}`,
    offers: p.sizes.map((s) => ({
      "@type": "Offer",
      priceCurrency: "PEN",
      price: s.price,
      availability: "https://schema.org/InStock",
      name: `${s.ml} ml`,
    })),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Colección", item: `${SITE_URL}/coleccion` },
      { "@type": "ListItem", position: 3, name: `${p.brand} ${p.name}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, crumbs]) }} />
      <ProductDetail product={p} />
      <NotesPyramid product={p} />
      <Related products={relatedProducts(p)} />
    </>
  );
}
