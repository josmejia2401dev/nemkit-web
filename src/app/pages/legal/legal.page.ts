import { Component, inject } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import {
  LEGAL_CONTACT_EMAIL,
  LEGAL_DOCUMENTS,
  LegalDocument,
} from "../../content/legal.generated";

const MONTHS_ES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

function formatDate(value: string): string {
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  if (!year || !month || !day) return value;
  return `${day} de ${MONTHS_ES[month - 1] ?? ""} de ${year}`;
}

/**
 * Página legal estática del portal. El contenido se genera desde `nemkit`
 * (`npm run sync-legal`), así no depende de la disponibilidad de la API y no
 * se desincroniza del texto que aceptan las apps.
 */
@Component({
  selector: "app-legal-page",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./legal.page.html",
  styleUrl: "./legal.page.css",
})
export class LegalPageComponent {
  private route = inject(ActivatedRoute);

  readonly document_: LegalDocument;
  readonly updatedLabel: string;
  readonly counterpart: LegalDocument;
  readonly contactEmail = LEGAL_CONTACT_EMAIL;

  constructor() {
    const slug = String(this.route.snapshot.data["slug"] ?? "terminos");
    this.document_ =
      LEGAL_DOCUMENTS.find((doc) => doc.slug === slug) ?? LEGAL_DOCUMENTS[0];
    this.updatedLabel = formatDate(this.document_.updatedAt);
    this.counterpart =
      LEGAL_DOCUMENTS.find((doc) => doc.slug !== this.document_.slug) ??
      LEGAL_DOCUMENTS[0];
  }
}
