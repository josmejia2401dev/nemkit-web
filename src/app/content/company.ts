import { CUSTOM_DEVELOPMENT } from "./custom";

export type CompanyPageKey = "nosotros" | "mision" | "vision";

export interface CompanyCard {
  icon: string;
  title: string;
  description: string;
}

export interface CompanyPageContent {
  key: CompanyPageKey;
  slug: string;
  eyebrow: string;
  title: string;
  lead: string;
  paragraphs: string[];
  cards: CompanyCard[];
  ctaTitle: string;
  ctaText: string;
}

export const COMPANY_VALUES: CompanyCard[] = [
  {
    icon: "◎",
    title: "Accesibilidad",
    description:
      "Creemos que digitalizar un negocio no debe depender de un gran presupuesto ni de un equipo técnico interno.",
  },
  {
    icon: "✓",
    title: "Claridad",
    description:
      "Explicamos lo que hacemos en lenguaje sencillo, con alcances claros y sin costos escondidos.",
  },
  {
    icon: "⚡",
    title: "Cercanía",
    description:
      "Trabajamos con metodologías ágiles y comunicación directa: entregas visibles y conversación constante.",
  },
  {
    icon: "◈",
    title: "Impacto",
    description:
      "Cada función debe resolver un problema real de la operación diaria, no solo verse bonita.",
  },
];

export const COMPANY_PAGES: Record<CompanyPageKey, CompanyPageContent> = {
  nosotros: {
    key: "nosotros",
    slug: "nosotros",
    eyebrow: "QUIÉNES SOMOS",
    title: "Tecnología accesible para negocios que quieren crecer.",
    lead:
      "Nemkit nace para que digitalizar un negocio pequeño no dependa de un gran presupuesto. Construimos herramientas claras que ordenan la operación diaria y liberan tiempo para lo importante.",
    paragraphs: [
      "Somos un equipo que combina desarrollo de software, agentes de inteligencia artificial y revisión humana para crear productos accesibles y servicios a la medida.",
      "Hoy nuestro producto principal es Nemkit Gym, una plataforma para gimnasios y centros de entrenamiento que reúne clientes, membresías, pagos, asistencia, tienda y retención en un solo lugar.",
      "El mismo conocimiento que usamos en nuestros productos lo ponemos al servicio de emprendimientos, micro y pequeñas empresas que necesitan automatizar procesos puntuales sin asumir el costo de una gran consultoría.",
    ],
    cards: COMPANY_VALUES,
    ctaTitle: "Conoce cómo pensamos y hacia dónde vamos.",
    ctaText: "Nuestra misión y nuestra visión resumen el propósito que guía cada decisión de producto.",
  },
  mision: {
    key: "mision",
    slug: "mision",
    eyebrow: "NUESTRA MISIÓN",
    title: "Hacer accesible la tecnología para los negocios que mueven la economía real.",
    lead: CUSTOM_DEVELOPMENT.mission,
    paragraphs: [
      "La misión de Nemkit es ayudar a las pequeñas y medianas empresas a dejar atrás los procesos manuales, con software en la nube, aplicaciones y webapps accesibles, construidos de forma ágil, cercana y a bajo costo.",
      "Lo aplicamos en cada producto: Nemkit Gym arranca con un plan gratuito real, sin tarjeta y con las funciones esenciales para operar desde el primer día.",
      "También lo aplicamos en el desarrollo a la medida: empezamos por un módulo útil, con entregas semanales y alcance claro, para que cada negocio avance a su ritmo.",
    ],
    cards: [
      {
        icon: "◎",
        title: "Producto útil",
        description: "Priorizamos funciones que resuelven el trabajo diario de un negocio real.",
      },
      {
        icon: "◷",
        title: "Entregas visibles",
        description: "Trabajamos por sprints cortos con avances que puedes probar y ajustar.",
      },
      {
        icon: "✓",
        title: "Precios justos",
        description: "Planes accesibles, sin letra menuda y con un plan gratuito para empezar.",
      },
    ],
    ctaTitle: "Nuestra visión es el siguiente capítulo.",
    ctaText: "Conoce hacia dónde queremos llevar a Nemkit en los próximos años.",
  },
  vision: {
    key: "vision",
    slug: "vision",
    eyebrow: "NUESTRA VISIÓN",
    title: "Ser una compañía reconocida por hacer crecer a las micro y pequeñas empresas.",
    lead: CUSTOM_DEVELOPMENT.vision,
    paragraphs: [
      "Queremos que Nemkit sea sinónimo de software accesible y acompañamiento real para los negocios que normalmente quedan fuera de las grandes soluciones.",
      "En el camino, buscamos que Nemkit Gym evolucione con funciones de retención, analítica y operación que ayuden a los gimnasios a tomar mejores decisiones.",
      "La meta es crecer sin perder lo que nos define: cercanía, claridad y tecnología que resuelve problemas concretos.",
    ],
    cards: [
      {
        icon: "↗",
        title: "Crecimiento con propósito",
        description: "Crecer como compañía y como producto, sin perder el foco en el negocio pequeño.",
      },
      {
        icon: "▦",
        title: "Productos conectados",
        description: "Una base sólida que permita sumar funcionalidades y módulos con el tiempo.",
      },
      {
        icon: "✓",
        title: "Confianza",
        description: "Seguridad, estabilidad y soporte cercano para que los negocios puedan crecer tranquilos.",
      },
    ],
    ctaTitle: "Detrás de la visión hay un equipo y una historia.",
    ctaText: "Conoce quiénes somos y los valores que nos guían.",
  },
};
