"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { useSyncExternalStore } from "react";
import { getProduct, FREE_SHIPPING_FROM } from "./products";

export interface CartLine {
  slug: string;
  ml: number;
  qty: number;
}

export interface LastOrder {
  id: string;
  name: string;
  email: string;
  total: number;
  items: number;
  district: string;
  method: string;
  date: string;
}

interface ShopState {
  cart: CartLine[];
  favorites: string[];
  lastOrder: LastOrder | null;
  addToCart: (slug: string, ml: number, qty?: number) => void;
  setQty: (slug: string, ml: number, qty: number) => void;
  removeFromCart: (slug: string, ml: number) => void;
  clearCart: () => void;
  toggleFavorite: (slug: string) => void;
  setLastOrder: (o: LastOrder) => void;
}

export const useShop = create<ShopState>()(
  persist(
    (set) => ({
      cart: [],
      favorites: [],
      lastOrder: null,
      addToCart: (slug, ml, qty = 1) =>
        set((s) => {
          const found = s.cart.find((l) => l.slug === slug && l.ml === ml);
          if (found) {
            return {
              cart: s.cart.map((l) =>
                l === found ? { ...l, qty: Math.min(10, l.qty + qty) } : l,
              ),
            };
          }
          return { cart: [...s.cart, { slug, ml, qty }] };
        }),
      setQty: (slug, ml, qty) =>
        set((s) => ({
          cart:
            qty <= 0
              ? s.cart.filter((l) => !(l.slug === slug && l.ml === ml))
              : s.cart.map((l) =>
                  l.slug === slug && l.ml === ml ? { ...l, qty: Math.min(10, qty) } : l,
                ),
        })),
      removeFromCart: (slug, ml) =>
        set((s) => ({ cart: s.cart.filter((l) => !(l.slug === slug && l.ml === ml)) })),
      clearCart: () => set({ cart: [] }),
      toggleFavorite: (slug) =>
        set((s) => ({
          favorites: s.favorites.includes(slug)
            ? s.favorites.filter((f) => f !== slug)
            : [...s.favorites, slug],
        })),
      setLastOrder: (o) => set({ lastOrder: o }),
    }),
    {
      name: "noir-essence",
      version: 1,
      storage: createJSONStorage(() => window.localStorage),
    },
  ),
);

interface UIState {
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  toast: { id: number; message: string } | null;
  setCartOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  setMenuOpen: (v: boolean) => void;
  notify: (message: string) => void;
}

export const useUI = create<UIState>()((set) => ({
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  toast: null,
  setCartOpen: (cartOpen) => set({ cartOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  notify: (message) => set({ toast: { id: Date.now(), message } }),
}));

const noop = () => () => {};

/** true only after hydration on the client: avoids SSR/localStorage mismatches. */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

export function priceOf(slug: string, ml: number) {
  const p = getProduct(slug);
  return p?.sizes.find((s) => s.ml === ml)?.price ?? 0;
}

export function cartTotals(cart: CartLine[], shippingMethod: "estandar" | "express" = "estandar", province = false) {
  const subtotal = cart.reduce((sum, l) => sum + priceOf(l.slug, l.ml) * l.qty, 0);
  const count = cart.reduce((n, l) => n + l.qty, 0);
  let shipping = 0;
  if (subtotal > 0) {
    if (shippingMethod === "express") shipping = province ? 45 : 25;
    else shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : province ? 25 : 15;
  }
  const total = subtotal + shipping;
  const igv = total - total / 1.18;
  return { subtotal, count, shipping, total, igv };
}
