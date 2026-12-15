"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { useShop, useUI, useHydrated } from "@/lib/store";
import { cn } from "@/lib/format";

export function FavoriteButton({ slug, name, className, withLabel }: { slug: string; name: string; className?: string; withLabel?: boolean }) {
  const hydrated = useHydrated();
  const active = useShop((s) => s.favorites.includes(slug)) && hydrated;
  const toggle = useShop((s) => s.toggleFavorite);
  const notify = useUI((s) => s.notify);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Quitar ${name} de favoritos` : `Añadir ${name} a favoritos`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
        notify(active ? "Retirado de favoritos" : "Guardado en favoritos");
      }}
      className={cn("inline-flex items-center gap-2", className)}
    >
      <motion.span key={String(active)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }} className="inline-flex">
        <Heart size={17} strokeWidth={1.25} fill={active ? "currentColor" : "none"} />
      </motion.span>
      {withLabel && <span className="text-[11px] tracking-[0.22em] uppercase">{active ? "En favoritos" : "Favorito"}</span>}
    </button>
  );
}
