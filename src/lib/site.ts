/**
 * Public base URL used for canonical links, sitemap and structured data.
 * Priority: explicit NEXT_PUBLIC_SITE_URL → Vercel production domain → Vercel preview → localhost.
 */
function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export const DEMO_NOTICE = "Tienda de demostración: no se procesan pagos reales ni se envían pedidos.";
