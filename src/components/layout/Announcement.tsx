const items = [
  "Envío gratuito en todo el Perú desde S/ 350",
  "Dos muestras de cortesía en cada pedido",
  "Empaque de regalo artesanal sin costo",
  "Precios referenciales en soles · IGV incluido",
];

export function Announcement() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden bg-noir py-2.5 text-ivory/80" aria-label="Anuncios">
      <div className="flex w-max animate-marquee gap-16 whitespace-nowrap text-[10.5px] tracking-[0.3em] uppercase">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-16" aria-hidden={i >= items.length}>
            {t}
            <span className="h-1 w-1 rotate-45 bg-brass" />
          </span>
        ))}
      </div>
    </div>
  );
}
