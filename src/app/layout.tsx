import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Toast } from "@/components/layout/Toast";
import { Cursor } from "@/components/ui/Cursor";
import { SITE_URL } from "@/lib/site";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Noir Essence — Alta perfumería en Lima",
    template: "%s · Noir Essence",
  },
  description:
    "Maison de alta perfumería en Lima. Perfumes de diseñador, nicho y perfumería árabe con notas olfativas detalladas, precios en soles y envío a todo el Perú.",
  keywords: ["perfumes Lima", "perfumería de lujo", "perfumes árabes Perú", "Lattafa Khamrah", "Versace Eros", "Bharara King"],
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Noir Essence",
    title: "Noir Essence — Alta perfumería en Lima",
    description: "Lo que queda cuando te vas. Perfumes de autor, nicho y perfumería árabe.",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0a09",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Noir Essence",
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
  currenciesAccepted: "PEN",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-PE" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#contenido" className="sr-only z-[200] bg-noir px-4 py-3 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Saltar al contenido
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <SmoothScroll />
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <CartDrawer />
        <SearchOverlay />
        <MobileMenu />
        <Toast />
        <Cursor />
      </body>
    </html>
  );
}
