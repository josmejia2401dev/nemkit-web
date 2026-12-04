import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CUSTOM_DEVELOPMENT } from "../../content/custom";
import { GYM, INVENTORY, RESTAURANT } from "../../content/products";

@Component({
  selector: "app-site-footer",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./site-footer.component.html",
})
export class SiteFooterComponent {
  readonly custom = CUSTOM_DEVELOPMENT;
  readonly inventory = INVENTORY;
  readonly restaurant = RESTAURANT;
  readonly gym = GYM;
  readonly year = new Date().getFullYear();
}
