import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CUSTOM_DEVELOPMENT } from "../../content/custom";

@Component({
  selector: "app-custom-page",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./custom.page.html",
  styleUrl: "./custom.page.css",
})
export class CustomPageComponent {
  readonly custom = CUSTOM_DEVELOPMENT;
}
