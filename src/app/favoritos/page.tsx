import type { Metadata } from "next";
import { FavoritesView } from "@/components/product/FavoritesView";

export const metadata: Metadata = {
  title: "Favoritos",
  description: "Tus fragancias guardadas en Noir Essence.",
  robots: { index: false },
};

export default function FavoritesPage() {
  return <FavoritesView />;
}
