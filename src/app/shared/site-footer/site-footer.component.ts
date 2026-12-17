import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CUSTOM_DEVELOPMENT } from "../../content/custom";
import { GYM } from "../../content/products";

@Component({
  selector: "app-site-footer",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./site-footer.component.html",
})
export class SiteFooterComponent {
  readonly custom = CUSTOM_DEVELOPMENT;
  readonly gym = GYM;
  readonly year = new Date().getFullYear();
}
