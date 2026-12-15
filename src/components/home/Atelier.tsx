import Image from "next/image";
import atelier from "../../../public/images/atelier.jpg";
import { Reveal, RiseText } from "@/components/ui/Reveal";

const SERVICES = [
  { t: "Muestras de cortesía", d: "Dos decants de 2 ml en cada pedido, elegidos según tu perfil olfativo." },
  { t: "Empaque artesanal", d: "Caja rígida negra, papel de seda y lacre. Lista para regalar." },
  { t: "Envío a todo el Perú", d: "24–48 h en Lima Metropolitana. 3–5 días hábiles en regiones." },
  { t: "Autenticidad", d: "Cada frasco llega sellado, con lote verificable y comprobante." },
];

export function Atelier() {
  return (
    <section className="bg-paper px-5 py-28 md:px-10 md:py-40" aria-labelledby="atelier-title">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <Reveal className="relative aspect-[4/3] overflow-hidden lg:aspect-[5/6]">
          <Image src={atelier} alt="Reflejos cálidos y desenfocados de frascos de perfume sobre una mesa" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" placeholder="blur" quality={80} />
          <span className="absolute left-5 top-5 bg-ivory/95 px-3 py-1.5 text-[10px] tracking-[0.25em] uppercase">La casa · Lima</span>
        </Reveal>
        <div>
          <p className="eyebrow text-ash">Capítulo IV</p>
          <RiseText as="h2" text="Una perfumería, no una tienda." className="display mt-5 block text-5xl md:text-7xl" />
          <p className="mt-6 max-w-md text-ash">
            Seleccionamos cada fragancia como un editor elige un libro. Te acompañamos antes, durante y después de encontrar la tuya.
          </p>
          <Reveal y={20}>
          <ul className="mt-12 divide-y divide-noir/12 border-y border-noir/12">
            {SERVICES.map((s, i) => (
              <li key={s.t} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5">
                  <span className="font-display text-lg text-brass italic">0{i + 1}</span>
                  <div>
                    <h3 className="text-[13px] tracking-[0.18em] uppercase">{s.t}</h3>
                    <p className="mt-1 text-[14px] text-ash">{s.d}</p>
                  </div>
                </li>
            ))}
          </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
