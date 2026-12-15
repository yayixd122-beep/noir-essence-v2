"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Search, ShoppingBag, Menu } from "lucide-react";
import { useShop, useUI, useHydrated } from "@/lib/store";
import { cn } from "@/lib/format";
import { Logo } from "./Logo";
import { Announcement } from "./Announcement";

export const NAV = [
  { href: "/coleccion", label: "Colección" },
  { href: "/coleccion?genero=masculino", label: "Para él" },
  { href: "/coleccion?genero=femenino", label: "Para ella" },
  { href: "/coleccion?casa=arabe", label: "Perfumería árabe" },
  { href: "/coleccion?casa=nicho", label: "Nicho" },
];

export function Header() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const count = useShop((s) => s.cart.reduce((n, l) => n + l.qty, 0));
  const favs = useShop((s) => s.favorites.length);
  const { setCartOpen, setSearchOpen, setMenuOpen } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dark = pathname === "/" && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color,border-color] duration-700 ease-[var(--ease-lux)]",
        hidden ? "-translate-y-full" : "translate-y-0",
        dark
          ? "border-b border-transparent bg-transparent text-ivory"
          : "border-b border-noir/10 bg-ivory/85 text-noir backdrop-blur-md",
      )}
    >
      <div className={cn("grid transition-[grid-template-rows] duration-700 ease-[var(--ease-lux)]", scrolled ? "grid-rows-[0fr]" : "grid-rows-[1fr]")}>
        <div className="overflow-hidden">
          <Announcement />
        </div>
      </div>
      <div className="mx-auto grid h-[var(--header-h)] max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10">
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="-ml-2 p-2 lg:hidden"
            aria-label="Abrir menú"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} strokeWidth={1.25} />
          </button>
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[12px] tracking-[0.12em] uppercase">
              {NAV.slice(0, 3).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-line">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link href="/" aria-label="Noir Essence — inicio" className="justify-self-center">
          <Logo />
        </Link>

        <div className="flex items-center justify-end gap-1 md:gap-3">
          <nav aria-label="Casas" className="mr-4 hidden xl:block">
            <ul className="flex items-center gap-7 text-[12px] tracking-[0.12em] uppercase">
              {NAV.slice(3).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-line">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button type="button" className="p-2" aria-label="Buscar perfumes" onClick={() => setSearchOpen(true)}>
            <Search size={19} strokeWidth={1.25} />
          </button>
          <Link href="/favoritos" className="relative hidden p-2 sm:block" aria-label={`Favoritos (${hydrated ? favs : 0})`}>
            <Heart size={19} strokeWidth={1.25} />
            {hydrated && favs > 0 && <Badge n={favs} dark={dark} />}
          </Link>
          <button
            type="button"
            className="relative -mr-2 p-2"
            aria-label={`Abrir carrito (${hydrated ? count : 0} productos)`}
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={19} strokeWidth={1.25} />
            {hydrated && count > 0 && <Badge n={count} dark={dark} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Badge({ n, dark }: { n: number; dark: boolean }) {
  return (
    <span
      className={cn(
        "absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[9px] leading-none tabular-nums",
        dark ? "bg-ivory text-noir" : "bg-noir text-ivory",
      )}
    >
      {n}
    </span>
  );
}
