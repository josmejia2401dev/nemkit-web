import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    title: "Nemkit — Productos y desarrollo de software para tu negocio",
    loadComponent: () =>
      import("./pages/home/home.page").then((module) => module.HomePageComponent),
  },
  {
    path: "desarrollo",
    title: "Desarrollo a la medida — Nemkit",
    loadComponent: () =>
      import("./pages/custom/custom.page").then((module) => module.CustomPageComponent),
  },
  {
    path: "inventory",
    title: "Nemkit Inventory — Vende simple y controla todo",
    loadComponent: () =>
      import("./pages/inventory/inventory.page").then((module) => module.InventoryPageComponent),
  },
  {
    path: "restaurant",
    title: "Nemkit Restaurant — Mesas, cocina y pedidos",
    loadComponent: () =>
      import("./pages/restaurant/restaurant.page").then((module) => module.RestaurantPageComponent),
  },
  {
    path: "gym",
    title: "Nemkit Gym — Clientes, membresías y asistencia",
    loadComponent: () =>
      import("./pages/gym/gym.page").then((module) => module.GymPageComponent),
  },
  {
    path: "legal/terminos",
    title: "Términos y Condiciones — Nemkit",
    data: { slug: "terminos" },
    loadComponent: () =>
      import("./pages/legal/legal.page").then((module) => module.LegalPageComponent),
  },
  {
    path: "legal/privacidad",
    title: "Política de Tratamiento de Datos — Nemkit",
    data: { slug: "privacidad" },
    loadComponent: () =>
      import("./pages/legal/legal.page").then((module) => module.LegalPageComponent),
  },
  { path: "**", redirectTo: "" },
];
