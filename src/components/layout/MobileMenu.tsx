"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useUI } from "@/lib/store";
import { NAV } from "./Header";

export function MobileMenu() {
  const open = useUI((s) => s.menuOpen);
  const setOpen = useUI((s) => s.setMenuOpen);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const links = [...NAV, { href: "/favoritos", label: "Favoritos" }, { href: "/carrito", label: "Carrito" }];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          className="grain fixed inset-0 z-[80] flex flex-col overflow-hidden bg-noir text-ivory"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex h-[var(--header-h)] items-center justify-between px-5">
            <span className="eyebrow text-ivory/60">Menú</span>
            <button type="button" className="-mr-2 p-2" aria-label="Cerrar menú" onClick={() => setOpen(false)} autoFocus>
              <X size={22} strokeWidth={1.25} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center px-6" aria-label="Menú móvil">
            <ul className="space-y-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={l.href} className="flex items-baseline gap-4 py-1 font-display text-[2.6rem] leading-tight font-light">
                    <span className="eyebrow w-6 text-brass">{String(i + 1).padStart(2, "0")}</span>
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>
          <p className="px-6 pb-8 text-[11px] tracking-[0.25em] text-ivory/50 uppercase">Lima · Perú — Atención 10:00 a 22:00</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
