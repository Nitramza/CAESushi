# CAE Sushi

Sitio estático de CAE Sushi construido con Next.js App Router, TypeScript, Tailwind CSS y Framer Motion.

## Desarrollo local

```sh
npm ci
npm run dev
```

Validación y exportación:

```sh
npm run typecheck
npm run build
```

El build genera el sitio estático en `out/`.

## Despliegue en Cloudflare Pages

El despliegue usa la integración Git nativa de Cloudflare Pages; no hay GitHub Actions para compilar ni publicar.

Configuración del proyecto en el dashboard de Cloudflare:

- **Production branch:** `master`.
- **Preview branches:** solo `release`. Excluye `develop` y `maintenance`.
- **Build command:** `npm run build`.
- **Build output directory:** `out`.
- **Variables de entorno:** `NEXT_PUBLIC_SITE_URL` con la URL del entorno (por defecto `https://cae-sushi.pages.dev`). No definas `NEXT_PUBLIC_BASE_PATH`.

El sitio se sirve desde la raíz, así que la misma exportación funciona en `pages.dev` y en el dominio propio. Para añadir el dominio comercial, ve a **Workers & Pages > proyecto > Custom domains** y configura los DNS que indique Cloudflare; después actualiza `NEXT_PUBLIC_SITE_URL`.

La rama `develop` es para integración; los cambios se publican al incorporarse a `master`.