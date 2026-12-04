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
  email: "nemkit.local@gmail.com",
  mailto: "mailto:nemkit.local@gmail.com?subject=Quiero%20desarrollo%20a%20la%20medida",
  eyebrow: "DESARROLLO A LA MEDIDA · AGENTES + REVISIÓN HUMANA",
  tagline: "El software que tu negocio necesita, no el que sobra.",
  description:
    "Diseñamos y construimos webapps, aplicaciones y automatizaciones para pequeñas y medianas empresas. Usamos agentes de desarrollo con IA para avanzar más rápido, con revisión humana, entregables semanales y un alcance claro desde el primer sprint.",
  bullets: [
    "Diagnóstico y propuesta en días, no en meses",
    "Entregables cada semana con metodología Scrum",
    "Bajo costo, alcance claro y sin sorpresas",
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
      description: "Pensado para micro y pequeñas empresas que necesitan crecer sin gran presupuesto.",
    },
  ],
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
    "Ayudar a las pequeñas y medianas empresas a dejar atrás los procesos manuales, digitalizando su operación con software en la nube, aplicaciones y webapps accesibles, construidos de forma ágil, cercana y a bajo costo.",
  vision:
    "En cinco años, ser una compañía consolidada y reconocida entre las diez mejores startups de la región por ayudar a las micro y pequeñas empresas a crecer con software accesible, automatización y acompañamiento real.",
} as const;
