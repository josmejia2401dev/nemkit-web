import { CONTACT_EMAIL, contactMailto } from "./contact";

/**
 * Servicio de desarrollo a la medida.
 *
 * No es un producto con cuenta propia: es una oferta de servicio que se
 * contacta por correo. Se mantiene aparte de `products.ts` para no forzar el
 * contrato de producto (appUrl, login, register) en algo que no lo es.
 */
export interface DevelopmentBenefit {
  icon: string;
  title: string;
  description: string;
}

export interface DevelopmentStep {
  index: string;
  title: string;
  description: string;
}

export interface DevelopmentFaq {
  question: string;
  answer: string;
}

export const CUSTOM_DEVELOPMENT = {
  name: "Desarrollo a la medida",
  slug: "desarrollo",
  email: CONTACT_EMAIL,
  mailto: contactMailto("Quiero desarrollo a la medida"),
  eyebrow: "DESARROLLO A LA MEDIDA · AGENTES + REVISIÓN HUMANA",
  tagline: "El software que tu negocio necesita, no el que sobra.",
  description:
    "Diseñamos y construimos webapps, aplicaciones y automatizaciones a bajo costo, pensadas para la comunidad: emprendimientos, micro y pequeños negocios y personas con recursos limitados que necesitan automatizar sus procesos. Usamos agentes de desarrollo con IA y revisión humana para avanzar más rápido, con entregables semanales y un alcance claro desde el primer sprint.",
  bullets: [
    "Diagnóstico y propuesta en días, no en meses",
    "Entregables cada semana con metodología Scrum",
    "Bajo costo y precios accesibles para la comunidad",
    "Automatiza procesos manuales y conecta tus herramientas",
  ],
  benefits: [
    {
      icon: "⚡",
      title: "Agentes de desarrollo",
      description: "Aceleramos el código con agentes de IA y revisión humana en cada entrega.",
    },
    {
      icon: "◷",
      title: "Entregables semanales",
      description: "Cada semana ves avances reales y puedes ajustar prioridades con el equipo.",
    },
    {
      icon: "◎",
      title: "Scrum y alcance claro",
      description: "Sprints cortos, historias priorizadas y una demo al final de cada ciclo.",
    },
    {
      icon: "◈",
      title: "Costo accesible",
      description: "Pensado para la comunidad: micro y pequeños negocios, emprendimientos y personas con recursos limitados que necesitan automatizar.",
    },
  ],
  pricing: {
    eyebrow: "PRECIOS ACCESIBLES",
    title: "Software a bajo costo, pensado para la comunidad.",
    description:
      "Automatizar no debería ser un lujo. Trabajamos con precios accesibles y por etapas para que emprendimientos, micro y pequeños negocios y personas con recursos limitados puedan ordenar sus procesos sin asumir el costo de una gran consultora.",
    items: [
      {
        icon: "◷",
        title: "Diagnóstico sin costo",
        description: "Revisamos tu proceso y te decimos qué conviene automatizar primero, sin compromiso.",
      },
      {
        icon: "◎",
        title: "Empieza por un módulo",
        description: "Arrancas con la parte que más te cuesta hoy y creces por etapas, sin pagar todo de una vez.",
      },
      {
        icon: "▤",
        title: "Pago por avance",
        description: "Cada sprint tiene alcance y precio claros: pagas por lo que ves funcionando.",
      },
      {
        icon: "✓",
        title: "Sin costos ocultos",
        description: "Sin licencias sorpresa ni letra menuda. La propuesta dice qué incluye y qué no.",
      },
    ],
  },
  useCases: [
    "Automatizar facturación y cobros",
    "Digitalizar inventarios y pedidos",
    "Portales de clientes y autoservicio",
    "Integraciones con correo o WhatsApp",
    "Tableros de control y reportes",
    "Aplicaciones internas para tu equipo",
  ],
  steps: [
    {
      index: "01",
      title: "Diagnóstico",
      description: "Entendemos el proceso manual, sus costos y qué parte conviene automatizar primero.",
    },
    {
      index: "02",
      title: "Propuesta y sprints",
      description: "Definimos alcance, prioridades y entregables semanales con Scrum.",
    },
    {
      index: "03",
      title: "Entrega y evolución",
      description: "Publicamos, medimos y seguimos mejorando con acompañamiento cercano.",
    },
  ],
  faq: [
    {
      question: "¿Trabajan con empresas pequeñas?",
      answer: "Sí. El servicio está pensado para micro, pequeñas y medianas empresas que quieren ordenar o automatizar su operación sin asumir el costo de una gran consultora.",
    },
    {
      question: "¿Por qué el desarrollo a la medida es de bajo costo?",
      answer: "Porque reutilizamos la base de Nemkit, aceleramos con agentes de desarrollo y trabajamos por sprints pequeños. El alcance queda claro y no pagas por lo que todavía no necesitas.",
    },
    {
      question: "¿Atienden personas y emprendimientos con recursos limitados?",
      answer: "Sí. El servicio está pensado para la comunidad: personas naturales, emprendimientos, micro y pequeños negocios que necesitan automatizar sin un gran presupuesto. Puedes empezar por un solo módulo y crecer por etapas.",
    },
    {
      question: "¿Cómo se define el precio?",
      answer: "Después del diagnóstico entregamos una propuesta con alcance y precio por sprints. La idea es empezar con un módulo útil y crecer por etapas.",
    },
    {
      question: "¿Qué recibo cada semana?",
      answer: "Una versión funcional o una demostración de lo trabajado, junto con las decisiones y el siguiente paso priorizado.",
    },
    {
      question: "¿Usan inteligencia artificial?",
      answer: "Sí. Usamos agentes de desarrollo para acelerar tareas repetitivas del ciclo de software. Cada entrega pasa por revisión humana y pruebas.",
    },
    {
      question: "¿Puedo empezar con una idea?",
      answer: "Sí. No necesitas un documento técnico: empezamos con el problema, el proceso actual y el resultado que esperas.",
    },
  ],
  mission:
    "Ayudar a las pequeñas y medianas empresas a dejar atrás los procesos manuales, digitalizando su operación con software en la nube, aplicaciones y webapps accesibles, construidos de forma ágil, cercana, a bajo costo y pensados para la comunidad.",
  vision:
    "En cinco años, ser una compañía consolidada y reconocida entre las diez mejores startups de la región por ayudar a las micro y pequeñas empresas a crecer con software accesible, automatización y acompañamiento real.",
} as const;
