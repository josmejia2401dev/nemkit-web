import { ViewportScroller } from "@angular/common";
import { Component, inject } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { SeoService } from "./core/seo.service";
import { SiteFooterComponent } from "./shared/site-footer/site-footer.component";
import { SiteHeaderComponent } from "./shared/site-header/site-header.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterOutlet, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: "./app.component.html",
})
export class AppComponent {
  private viewportScroller = inject(ViewportScroller);

  constructor() {
    inject(SeoService).init();
    // El router ignora `scroll-padding-top`; replicamos ese offset para que los
    // enlaces con fragment no dejen el título bajo la cabecera fija.
    this.viewportScroller.setOffset(() => {
      const padding = Number.parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      return [0, Number.isFinite(padding) ? padding : 0];
    });
  }
}
