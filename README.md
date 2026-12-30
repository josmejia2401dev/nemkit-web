# nemkit-web

Portal público de **Nemkit** enfocado en el servicio de **desarrollo a la medida** para micro y pequeños negocios, con **NemGym** como producto para gimnasios:

| Producto / servicio | App / URL | Estado |
|---|---|---|
| NemGym | `https://nemgym.pages.dev` | Disponible |
| Desarrollo a la medida | `https://nemkit.pages.dev/desarrollo` | Disponible |
| Nemkit (este portal) | `https://nemkit.pages.dev` | — |

## Desarrollo

```bash
npm install
npm start -- --port 4400
```

Abre `http://localhost:4400`.

URL de la app de NemGym en `src/environments/environment.ts`:

- `gymAppUrl` → `http://localhost:4300`.

Producción:

- NemGym: `https://nemgym.pages.dev`.

## Rutas

```text
/            Landing principal enfocada en desarrollo a la medida (NemGym como producto secundario)
/gym         Subpágina de NemGym: descripción, funciones, características y plan
/planes      Redirección a /gym (el plan de NemGym vive en su subpágina)
/nosotros    Quiénes somos
/mision      Misión
/vision      Visión
/desarrollo  Servicio de desarrollo a la medida y contacto
/legal/*     Términos y Condiciones / Política de Datos
```

## Build y despliegue

```bash
npm run build
```

Salida en `dist/nemkit-web/browser`.

### Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist/nemkit-web/browser`
- SPA fallback: `public/_redirects` con `/* /index.html 200`

Cloudflare no lee `netlify.toml`; por eso el fallback vive en `public/_redirects`
y se copia al directorio de salida. Si la raíz `/` también devuelve 404, revisa
que el output directory sea exactamente `dist/nemkit-web/browser`.

Netlify sigue funcionando con `netlify.toml` mientras se completa la migración.

## Estructura

- `src/app/app.routes.ts`: rutas del portal y metadatos SEO por ruta.
- `src/app/core/seo.service.ts`: actualización dinámica de title, meta, canonical y Open Graph.
- `src/app/content/products.ts`: contenido de NemGym, preguntas frecuentes y base de la plataforma.
- `src/app/content/company.ts`: contenido de quiénes somos, misión y visión.
- `src/app/content/custom.ts`: contenido del servicio de desarrollo a la medida.
- `src/app/content/contact.ts`: correo de contacto y helper `mailto`.
- `src/app/pages/`: home, desarrollo, NemGym, nosotros/misión/visión y legal.
- `src/app/shared/`: header, footer, tarjetas, visuales y página de producto.
- `src/styles.css`: sistema visual y estilos del portal.
- `src/index.html`: SEO base, Open Graph, Twitter y JSON-LD.
- `public/`: favicon, OG, robots y sitemap.

## Identidad

- Base oscura: `#070A08`, paneles `#0D1310`, bordes `#1E2A24`,
  textos `#F3F6F4` / `#A6B3AB`.
- NemGym: acento petróleo `#276650`, hover `#327A60` y texto de acento `#5FA98C` (igual que la app de NemGym).
- Tipografía: Space Grotesk, Inter y JetBrains Mono.
- Stack: Angular 21 standalone + Signals (OnPush), TailwindCSS 4.3.5, PrimeNG 21.1.10 (Prime Mobile) y ZoneJS (sin Angular 22).
