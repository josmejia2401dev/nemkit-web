import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { GYM } from "../../content/products";

@Component({
  selector: "app-plans-page",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./plans.page.html",
})
export class PlansPageComponent {
  readonly product = GYM;
  readonly plan = GYM.plans[0];
}
