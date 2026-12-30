# E2E — `nemkit-web`

Pruebas E2E Playwright del portal público de Nemkit (desarrollo a la medida y
presentación de NemGym). Viven en `tests/e2e/`.

## Alcance inicial

* Navegación pública y CTAs hacia la app de NemGym.
* Contenido por sección, enlaces externos y metadatos SEO básicos.
* Paridad móvil/escritorio (áreas táctiles, sin scroll horizontal).
* Formulario de contacto/feedback si aplica (validación y estados).

## Requisitos

* Node `v26.x`, dependencias instaladas (`npm ci` en la raíz del repo).
* App dev en `http://127.0.0.1:4400` (`npm start -- --port 4400`).
* `npx playwright install chromium`.

## Estructura objetivo

```text
tests/e2e/
├── playwright.config.ts
├── pages/                 # POM sin aserciones
├── specs/*.spec.ts
├── test-results/
└── playwright-report/
```

## Configuración local

* `E2E_BASE_URL` — por defecto `http://127.0.0.1:4400`.
* `gymAppUrl` puede apuntarse a una app local de Gym en pruebas.

## Reglas

* Solo entorno local/dev; nunca apuntar a producción.
* Locators semánticos, aserciones web-first y cero `waitForTimeout`.
* Los hallazgos se documentan con evidencia antes de cualquier corrección.
