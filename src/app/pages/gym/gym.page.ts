import { Component } from "@angular/core";
import { GYM } from "../../content/products";
import { ProductPageComponent } from "../../shared/product-page/product-page.component";

@Component({
  selector: "app-gym-page",
  standalone: true,
  imports: [ProductPageComponent],
  templateUrl: "./gym.page.html",
})
export class GymPageComponent {
  readonly product = GYM;
}
