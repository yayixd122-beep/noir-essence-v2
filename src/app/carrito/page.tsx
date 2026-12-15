import type { Metadata } from "next";
import { CartView } from "@/components/product/CartView";

export const metadata: Metadata = {
  title: "Carrito",
  robots: { index: false },
};

export default function CartPage() {
  return <CartView />;
}
