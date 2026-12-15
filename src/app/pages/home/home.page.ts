import { Component, computed, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CUSTOM_DEVELOPMENT } from "../../content/custom";
import { contactMailto } from "../../content/contact";
import {
  ADVANCED_PLAN,
  BASIC_PLAN,
  GYM,
  HOME_FAQ,
  INVENTORY,
  PLATFORM_FEATURES,
  PRODUCTS,
  RESTAURANT,
  type ProductId,
  type ProductScreenshot,
} from "../../content/products";
import { ProductCardComponent } from "../../shared/product-card/product-card.component";
import { ProductVisualComponent } from "../../shared/product-visual/product-visual.component";

interface HeroVisual {
  id: ProductId;
  tab: string;
  label: string;
  kind: ProductScreenshot["kind"];
}

const HERO_VISUALS: HeroVisual[] = [
  { id: "inventory", tab: "Inventory", label: "INVENTORY · CAJA Y STOCK", kind: "dashboard" },
  { id: "restaurant", tab: "Restaurant", label: "RESTAURANT · COCINA", kind: "kitchen" },
  { id: "gym", tab: "Gym", label: "GYM · MEMBRESÍAS Y ASISTENCIA", kind: "gym-dashboard" },
];

@Component({
  selector: "app-home-page",
  standalone: true,
  imports: [RouterLink, ProductCardComponent, ProductVisualComponent],
  templateUrl: "./home.page.html",
})
export class HomePageComponent {
  readonly custom = CUSTOM_DEVELOPMENT;
  readonly inventory = INVENTORY;
  readonly restaurant = RESTAURANT;
  readonly gym = GYM;
  readonly products = PRODUCTS;
  readonly platformFeatures = PLATFORM_FEATURES;
  readonly faq = HOME_FAQ;
  readonly basicPlan = BASIC_PLAN;
  readonly advancedPlan = ADVANCED_PLAN;
  readonly basicNotifyHref = contactMailto(BASIC_PLAN.notifySubject);
  readonly advancedNotifyHref = contactMailto(ADVANCED_PLAN.notifySubject);

  readonly heroVisuals = HERO_VISUALS;
  readonly activeVisualId = signal<ProductId>("inventory");
  readonly activeVisual = computed(
    () => HERO_VISUALS.find((item) => item.id === this.activeVisualId()) ?? HERO_VISUALS[0],
  );
}
