import { Component, inject } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import {
  COMPANY_PAGES,
  type CompanyPageContent,
  type CompanyPageKey,
} from "../../content/company";

const LINKS: Array<{ key: CompanyPageKey; label: string }> = [
  { key: "nosotros", label: "Quiénes somos" },
  { key: "mision", label: "Misión" },
  { key: "vision", label: "Visión" },
];

@Component({
  selector: "app-about-page",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./about.page.html",
})
export class AboutPageComponent {
  private readonly route = inject(ActivatedRoute);
  readonly page: CompanyPageContent;
  readonly links = LINKS;

  constructor() {
    const key = (this.route.snapshot.data["companyPage"] as CompanyPageKey) ?? "nosotros";
    this.page = COMPANY_PAGES[key] ?? COMPANY_PAGES.nosotros;
  }
}
