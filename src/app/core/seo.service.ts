import { DOCUMENT } from "@angular/common";
import { Injectable, inject } from "@angular/core";
import { Meta, Title } from "@angular/platform-browser";
import { ActivatedRouteSnapshot, NavigationEnd, Router } from "@angular/router";
import { filter } from "rxjs";

interface SeoData {
  title: string;
  description: string;
  keywords?: string;
  path?: string;
}

const BASE_URL = "https://nemkit.pages.dev";
const DEFAULT_SEO: SeoData = {
  title: "NemGym y desarrollo de software accesible — Nemkit",
  description:
    "NemGym reúne clientes, membresías, asistencia, tienda y retención para tu gimnasio, con un plan gratuito sin tarjeta. También construimos software a la medida para pequeños negocios.",
  path: "",
};

@Injectable({ providedIn: "root" })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  init(): void {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.apply());
    this.apply();
  }

  private apply(): void {
    const data = this.collectData(this.router.routerState.snapshot.root) ?? DEFAULT_SEO;
    const path = data.path ?? this.normalizePath(this.router.url);
    const url = path ? `${BASE_URL}${path}` : `${BASE_URL}/`;

    this.title.setTitle(data.title);
    this.meta.updateTag({ name: "title", content: data.title });
    this.meta.updateTag({ name: "description", content: data.description });
    if (data.keywords) this.meta.updateTag({ name: "keywords", content: data.keywords });
    this.meta.updateTag({ name: "robots", content: "index, follow" });
    this.meta.updateTag({ property: "og:title", content: data.title });
    this.meta.updateTag({ property: "og:description", content: data.description });
    this.meta.updateTag({ property: "og:url", content: url });
    this.meta.updateTag({ property: "og:type", content: "website" });
    this.meta.updateTag({ name: "twitter:card", content: "summary_large_image" });
    this.meta.updateTag({ name: "twitter:title", content: data.title });
    this.meta.updateTag({ name: "twitter:description", content: data.description });

    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement("link");
      canonical.rel = "canonical";
      this.document.head.appendChild(canonical);
    }
    canonical.href = url;
  }

  private collectData(route: ActivatedRouteSnapshot): SeoData | null {
    let current: ActivatedRouteSnapshot | null = route;
    let result: SeoData | null = null;
    while (current) {
      const seo = current.data?.["seo"] as SeoData | undefined;
      if (seo) result = seo;
      current = current.firstChild;
    }
    return result;
  }

  private normalizePath(url: string): string {
    const path = url.split(/[?#]/)[0].replace(/\/+$/, "");
    return path === "/" ? "" : path;
  }
}
