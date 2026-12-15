import Link from "next/link";
import { Newsletter } from "./Newsletter";

const cols = [
  {
    title: "La casa",
    links: [
      { href: "/coleccion", label: "Toda la colección" },
      { href: "/coleccion?casa=nicho", label: "Perfumería de nicho" },
      { href: "/coleccion?casa=arabe", label: "Perfumería árabe" },
      { href: "/favoritos", label: "Favoritos" },
    ],
  },
  {
    title: "Familias",
    links: [
      { href: "/coleccion?familia=ambar", label: "Ámbar" },
      { href: "/coleccion?familia=amaderado", label: "Amaderado" },
      { href: "/coleccion?familia=gourmand", label: "Gourmand" },
      { href: "/coleccion?familia=floral", label: "Floral" },
    ],
  },
  {
    title: "Servicio",
    links: [
      { href: "/carrito", label: "Carrito" },
      { href: "/checkout", label: "Checkout" },
      { href: "/coleccion?orden=precio-asc", label: "Regalos desde S/ 159" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-noir text-ivory">
      <div className="mx-auto max-w-[1600px] px-5 pt-24 md:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr]">
          <Newsletter />
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <h3 className="eyebrow text-ivory/45">{c.title}</h3>
                <ul className="mt-5 space-y-3 text-[14px]">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="link-line text-ivory/85 hover:text-ivory">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-24 select-none overflow-hidden" aria-hidden>
        <p className="display translate-y-[0.18em] text-center text-[19.5vw] leading-[0.8] whitespace-nowrap text-ivory/[0.07]">
          Noir Essence
        </p>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-5 py-6 text-[11px] tracking-[0.12em] text-ivory/45 md:flex-row md:items-center md:justify-between md:px-10">
          <p>© {new Date().getFullYear()} Noir Essence — Proyecto de demostración. Precios referenciales en soles (PEN).</p>
          <p>Las marcas mencionadas pertenecen a sus respectivos titulares. Ilustraciones originales.</p>
        </div>
      </div>
    </footer>
  );
}
