import type { Metadata } from "next";
import { Confirmation } from "@/components/product/Confirmation";

export const metadata: Metadata = {
  title: "Pedido confirmado",
  robots: { index: false },
};

export default function ConfirmationPage() {
  return <Confirmation />;
}
