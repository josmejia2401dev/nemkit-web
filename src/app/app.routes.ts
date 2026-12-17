import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    title: "NemGym y desarrollo de software accesible — Nemkit",
    data: {
      seo: {
        title: "NemGym y desarrollo de software accesible — Nemkit",
        description:
          "NemGym reúne clientes, membresías, asistencia, tienda y retención para tu gimnasio, con un plan gratuito sin tarjeta. También construimos software a la medida para pequeños negocios.",
        keywords:
          "nemgym, nemkit, software para gimnasios, gestión de gimnasios, membresías, asistencia, tienda para gimnasios, retención de clientes, desarrollo a la medida, software accesible",
        path: "",
      },
    },
    loadComponent: () =>
      import("./pages/home/home.page").then((module) => module.HomePageComponent),
  },
  {
    path: "gym",
    title: "NemGym — Software para gimnasios | Nemkit",
    data: {
      seo: {
        title: "NemGym — Software para gimnasios | Nemkit",
        description:
          "Descubre NemGym: clientes, planes, membresías, pagos, asistencia, analítica, tienda, cartera y recordatorios para tu gimnasio. Empieza gratis, sin tarjeta.",
        keywords:
          "nemgym, nemkit gym, software para gimnasios, membresías para gimnasios, control de asistencia, tienda para gimnasios, retención de socios",
        path: "/gym",
      },
    },
    loadComponent: () =>
      import("./pages/gym/gym.page").then((module) => module.GymPageComponent),
  },
  {
    path: "planes",
    title: "Plan gratuito de NemGym — Nemkit",
    data: {
      seo: {
        title: "Plan gratuito de NemGym — Nemkit",
        description:
          "NemGym tiene un plan Gratuito para siempre, sin tarjeta. Incluye hasta 50 clientes, 5 planes de membresía, asistencia, tienda y reportes.",
        keywords:
          "plan gratuito gimnasio, nemgym gratis, software para gimnasios gratis, plan de gimnasio sin tarjeta",
        path: "/planes",
      },
    },
    loadComponent: () =>
      import("./pages/plans/plans.page").then((module) => module.PlansPageComponent),
  },
  {
    path: "nosotros",
    title: "Quiénes somos — Nemkit",
    data: {
      companyPage: "nosotros",
      seo: {
        title: "Quiénes somos — Nemkit",
        description:
          "Conoce a Nemkit: un equipo que construye software accesible para gimnasios y pequeños negocios, con productos como NemGym y desarrollo a la medida.",
        keywords: "quiénes somos nemkit, empresa de software, nemgym, software accesible, desarrollo a la medida",
        path: "/nosotros",
      },
    },
    loadComponent: () =>
      import("./pages/about/about.page").then((module) => module.AboutPageComponent),
  },
  {
    path: "mision",
    title: "Misión — Nemkit",
    data: {
      companyPage: "mision",
      seo: {
        title: "Misión — Nemkit",
        description:
          "La misión de Nemkit es hacer accesible la tecnología para pequeños negocios, con software en la nube, automatización y acompañamiento real.",
        keywords: "misión nemkit, propósito nemkit, software accesible, pymes",
        path: "/mision",
      },
    },
    loadComponent: () =>
      import("./pages/about/about.page").then((module) => module.AboutPageComponent),
  },
  {
    path: "vision",
    title: "Visión — Nemkit",
    data: {
      companyPage: "vision",
      seo: {
        title: "Visión — Nemkit",
        description:
          "Queremos ser una compañía reconocida por ayudar a las micro y pequeñas empresas a crecer con software accesible, automatización y acompañamiento real.",
        keywords: "visión nemkit, futuro nemkit, startups de software, pymes",
        path: "/vision",
      },
    },
    loadComponent: () =>
      import("./pages/about/about.page").then((module) => module.AboutPageComponent),
  },
  {
    path: "desarrollo",
    title: "Desarrollo a la medida — Nemkit",
    data: {
      seo: {
        title: "Desarrollo a la medida — Nemkit",
        description:
          "Diseñamos webapps, aplicaciones y automatizaciones a bajo costo para emprendimientos y pequeños negocios, con agentes de desarrollo, entregables semanales y Scrum.",
        keywords:
          "desarrollo a la medida, software a la medida, automatización de procesos, webapps, agentes de desarrollo, scrum",
        path: "/desarrollo",
      },
    },
    loadComponent: () =>
      import("./pages/custom/custom.page").then((module) => module.CustomPageComponent),
  },
  {
    path: "legal/terminos",
    title: "Términos y Condiciones — Nemkit",
    data: {
      slug: "terminos",
      seo: {
        title: "Términos y Condiciones — Nemkit",
        description: "Términos y condiciones de uso de la plataforma Nemkit.",
        path: "/legal/terminos",
      },
    },
    loadComponent: () =>
      import("./pages/legal/legal.page").then((module) => module.LegalPageComponent),
  },
  {
    path: "legal/privacidad",
    title: "Política de Tratamiento de Datos — Nemkit",
    data: {
      slug: "privacidad",
      seo: {
        title: "Política de Tratamiento de Datos — Nemkit",
        description: "Política de tratamiento y protección de datos personales de Nemkit.",
        path: "/legal/privacidad",
      },
    },
    loadComponent: () =>
      import("./pages/legal/legal.page").then((module) => module.LegalPageComponent),
  },
  { path: "**", redirectTo: "" },
];
