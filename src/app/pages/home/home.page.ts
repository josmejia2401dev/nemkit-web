import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CUSTOM_DEVELOPMENT } from "../../content/custom";
import {
  GYM,
  HOME_FAQ,
  PLATFORM_FEATURES,
  PRODUCTS,
} from "../../content/products";
import { ProductCardComponent } from "../../shared/product-card/product-card.component";
import { ProductVisualComponent } from "../../shared/product-visual/product-visual.component";

@Component({
  selector: "app-home-page",
  standalone: true,
  imports: [RouterLink, ProductCardComponent, ProductVisualComponent],
  templateUrl: "./home.page.html",
})
export class HomePageComponent {
  readonly custom = CUSTOM_DEVELOPMENT;
  readonly gym = GYM;
  readonly products = PRODUCTS;
  readonly platformFeatures = PLATFORM_FEATURES;
  readonly faq = HOME_FAQ;
  readonly plan = GYM.plans[0];
}
