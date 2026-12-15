import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[90svh] flex-col items-center justify-center overflow-hidden bg-noir px-6 pt-[var(--header-total)] text-center text-ivory">
      <p className="eyebrow text-brass">Error 404</p>
      <h1 className="display mt-6 text-6xl md:text-8xl">
        Este aroma <em>se ha evaporado.</em>
      </h1>
      <p className="mt-6 max-w-md text-ivory/60">La página que buscas no existe o cambió de lugar. La colección completa sigue aquí.</p>
      <Link href="/coleccion" className="btn btn-ghost-dark mt-10">
        Volver a la colección
      </Link>
    </section>
  );
}
