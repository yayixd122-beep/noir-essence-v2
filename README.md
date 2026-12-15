# NOIR ESSENCE — Maison de alta perfumería (demo)

Tienda online de perfumes de lujo: Next.js 16 (App Router), TypeScript, Tailwind CSS 4, GSAP + ScrollTrigger, Motion, Lenis y Lucide.

> **Proyecto de demostración.** El checkout es simulado: no se procesan pagos, no se guardan datos de tarjeta y no se envían pedidos. Los precios son referenciales en soles (PEN).

## Desarrollo local

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
npm start       # sirve el build de producción
```

Requiere Node.js 20.9 o superior.

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. En Vercel, elige **Add New → Project** e importa el repositorio. El framework se detecta solo (Next.js); no hace falta configurar nada.
3. Variables de entorno: ninguna obligatoria. Opcionalmente, `NEXT_PUBLIC_SITE_URL` con tu dominio propio (ver `.env.example`). Si no se define, se usa el dominio de producción de Vercel para los enlaces canónicos, el sitemap y los datos estructurados.

## Funcionalidades

- Portada cinematográfica: telón de cine, humo en canvas, luz que sigue al cursor, carrusel de frascos y parallax.
- Catálogo de 14 perfumes reales con búsqueda por nombre, casa o nota, filtros (familia, género, casa, precio, concentración), orden y URL compartible.
- Ficha de producto con tamaños, pirámide olfativa (salida, corazón y fondo), acordes, duración y estela, JSON-LD y metadatos.
- Favoritos y carrito persistentes en `localStorage`, con panel lateral.
- Checkout de demostración en tres pasos con validación y página de confirmación.
- SEO (metadatos, sitemap, robots, manifest, datos estructurados) y accesibilidad (salto al contenido, foco visible, diálogos con Escape, `prefers-reduced-motion`).

## Imágenes y licencias

| Recurso | Origen | Licencia |
| --- | --- | --- |
| Frascos de perfume | Ilustraciones SVG originales generadas por código (`src/components/product/BottleArt.tsx`) | Propias del proyecto |
| `public/images/ritual.jpg` | [Unsplash · photo-1588405748880-12d1d2a59f75](https://images.unsplash.com/photo-1588405748880-12d1d2a59f75) | [Licencia Unsplash](https://unsplash.com/license) |
| `public/images/atelier.jpg` | [Unsplash · photo-1615634260167-c8cdede054de](https://images.unsplash.com/photo-1615634260167-c8cdede054de) | [Licencia Unsplash](https://unsplash.com/license) |
| `src/app/icon.svg` | Diseño propio | Propio del proyecto |

Ambas fotos fueron **editadas para eliminar marcas registradas** (la Licencia Unsplash no cubre derechos de marca): `atelier.jpg` se desenfocó por completo y en `ritual.jpg` se difuminó la etiqueta del frasco.

La Licencia Unsplash permite el uso gratuito, también comercial, sin atribución obligatoria. Las fotos se sirven desde el propio proyecto (importación estática optimizada por `next/image`), sin depender de servicios externos en producción.

Las marcas y nombres de perfumes pertenecen a sus respectivos titulares y se citan solo con fines descriptivos. Los frascos no reproducen los diseños reales.
