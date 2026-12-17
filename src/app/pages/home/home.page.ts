import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CUSTOM_DEVELOPMENT } from "../../content/custom";
import { GYM, HOME_FAQ, PLATFORM_FEATURES } from "../../content/products";
import { ProductCardComponent } from "../../shared/product-card/product-card.component";

@Component({
  selector: "app-home-page",
  standalone: true,
  imports: [RouterLink, ProductCardComponent],
  templateUrl: "./home.page.html",
})
export class HomePageComponent {
  readonly custom = CUSTOM_DEVELOPMENT;
  readonly gym = GYM;
  readonly platformFeatures = PLATFORM_FEATURES;
  readonly faq = HOME_FAQ;
}
