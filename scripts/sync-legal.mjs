import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Genera `src/app/content/legal.generated.ts` a partir de la fuente de verdad
 * del backend (`nemkit/src/modules/foundation/legal/legal.content.js`).
 *
 * El portal es un repo público y no depende de `@nemkit/foundation-web`, así
 * que el texto se versiona como contenido estático: las páginas legales
 * funcionan aunque la API esté caída.
 *
 * Uso (con `nemkit` clonado junto a este repo): `npm run sync-legal`.
 */
const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const source = path.resolve(
  here,
  "../../nemkit/src/modules/foundation/legal/legal.content.js",
);
const constants = path.resolve(
  here,
  "../../nemkit/src/modules/foundation/legal/legal.constants.js",
);
const target = path.resolve(here, "../src/app/content/legal.generated.ts");

if (!fs.existsSync(source) || !fs.existsSync(constants)) {
  console.error(`No se encontró la fuente legal en ${source}`);
  console.error("Clona nemkit junto a este repo antes de sincronizar.");
  process.exit(1);
}

const { LEGAL_DOCUMENTS } = require(source);
const { LEGAL_CONTACT_EMAIL } = require(constants);

const header = `// ARCHIVO GENERADO por scripts/sync-legal.mjs — no editar a mano.
// Fuente: nemkit/src/modules/foundation/legal/legal.content.js

export type LegalDocumentType = "terms" | "privacy";

export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  paragraphsAfter?: string[];
}

export interface LegalDocument {
  slug: string;
  type: LegalDocumentType;
  title: string;
  version: string;
  updatedAt: string;
  summary: string;
  notice?: string;
  sections: LegalSection[];
}

export const LEGAL_DOCUMENTS: LegalDocument[] = ${JSON.stringify(LEGAL_DOCUMENTS, null, 2)};

export const LEGAL_CONTACT_EMAIL = ${JSON.stringify(LEGAL_CONTACT_EMAIL)};
`;

fs.writeFileSync(target, header, "utf8");
console.log(
  `legal.generated.ts actualizado: ${LEGAL_DOCUMENTS.length} documentos → ${path.relative(process.cwd(), target)}`,
);
