import { environment } from "../../environments/environment";

export type ProductId = "gym";

export interface ProductFeature {
  icon: string;
  title: string;
  description: string;
}

export interface ProductCharacteristic {
  label: string;
  value: string;
}

export interface FlowStep {
  index: string;
  title: string;
  description: string;
}

export interface ProductRole {
  name: string;
  description: string;
}

export interface ProductScreenshot {
  kind:
    | "gym-dashboard"
    | "gym-memberships"
    | "gym-attendance"
    | "gym-payments"
    | "gym-retention"
    | "gym-store";
  title: string;
  caption: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface PlanCta {
  label: string;
  href?: string;
}

export interface ProductPlan {
  id: "gratuito";
  name: string;
  price: string;
  period: string;
  tagline: string;
  limits: string[];
  note: string;
  cta: PlanCta;
}

export interface ProductContent {
  id: ProductId;
  icon: string;
  name: string;
  slug: string;
  eyebrow: string;
  tagline: string;
  description: string;
  accent: "gym";
  appUrl: string;
  loginUrl: string;
  registerUrl: string;
  heroBullets: string[];
  audience: string[];
  features: ProductFeature[];
  characteristics: ProductCharacteristic[];
  flow: FlowStep[];
  roles: ProductRole[];
  screenshots: ProductScreenshot[];
  plans: ProductPlan[];
  faq: ProductFaq[];
}

const trim = (url: string): string => url.replace(/\/$/, "");

const gymApp = trim(environment.gymAppUrl);
const gymRegister = `${gymApp}/register`;

const freePlan = (limits: string[], note: string, registerUrl: string): ProductPlan => ({
  id: "gratuito",
  name: "Gratuito",
  price: "$0",
  period: "para siempre",
  tagline: "Todo lo esencial para operar tu gimnasio desde el primer día, sin tarjeta.",
  limits,
  note,
  cta: { label: "Empezar gratis", href: registerUrl },
});

export const GYM: ProductContent = {
  id: "gym",
  icon: "🏋",
  name: "Nemkit Gym",
  slug: "gym",
  eyebrow: "GIMNASIO · PLAN GRATUITO DISPONIBLE",
  tagline: "Tu gimnasio, en movimiento.",
  description:
    "Clientes, planes, membresías, pagos, gastos, asistencia, tienda y retención en un solo lugar. Controla quién está activo, qué debe pagar, quién entra y a quién necesitas contactar, sin hojas de cálculo.",
  accent: "gym",
  appUrl: gymApp,
  loginUrl: `${gymApp}/login`,
  registerUrl: gymRegister,
  heroBullets: [
    "Clientes, membresías y vencimientos automáticos",
    "Asistencia con lista filtrable, edición y retención de 2 meses",
    "Tienda con categorías, impuestos, recibos PDF y cartera",
    "Clientes en riesgo, analítica y recordatorios manuales",
    "Congela membresías y controla pagos, gastos y reportes",
  ],
  audience: [
    "Gimnasios",
    "Estudios de entrenamiento",
    "Boxes de CrossFit",
    "Centros de yoga y pilates",
    "Entrenadores independientes",
    "Gimnasios con planes mensuales",
  ],
  features: [
    {
      icon: "◉",
      title: "Clientes y retención",
      description:
        "Ficha de cliente con datos opcionales, última visita, marca de cliente en riesgo y filtros de atención.",
    },
    {
      icon: "▤",
      title: "Planes y membresías",
      description:
        "Crea planes por días o meses, asigna y renueva membresías y calcula vencimientos automáticamente.",
    },
    {
      icon: "◷",
      title: "Congelar membresías",
      description:
        "Pausa una membresía activa por días con motivo, extiende la vigencia y bloquea la asistencia durante la pausa.",
    },
    {
      icon: "↗",
      title: "Ingresos y gastos",
      description:
        "Registra pagos, renovaciones y gastos por categoría para conocer la ganancia real del mes.",
    },
    {
      icon: "✓",
      title: "Asistencia y analítica",
      description:
        "Registra, modifica o elimina asistencias con una lista filtrable de clientes y consulta horas pico y actividad.",
    },
    {
      icon: "▦",
      title: "Tienda y punto de venta",
      description:
        "Productos con categorías, impuestos, stock, ventas de contado o fiadas, recibos y comprobantes PDF.",
    },
    {
      icon: "◎",
      title: "Cartera y abonos",
      description:
        "Controla ventas a crédito, abonos parciales y saldos pendientes por cliente desde un solo lugar.",
    },
    {
      icon: "✉",
      title: "Recordatorios manuales",
      description:
        "Prepara mensajes de vencimiento o reconexión para abrir WhatsApp con el texto listo o enviar un correo puntual.",
    },
    {
      icon: "↗",
      title: "Dashboard y reportes",
      description:
        "Resumen de clientes, vencimientos, riesgo de abandono, membresías, ingresos, gastos y tienda.",
    },
    {
      icon: "⚿",
      title: "Seguridad y roles",
      description:
        "Cada negocio ve solo su información, con sesiones seguras, permisos y trazabilidad de operaciones.",
    },
  ],
  characteristics: [
    { label: "Modalidad", value: "Web, sin instalación" },
    { label: "Plan", value: "Gratuito para siempre" },
    { label: "Capacidad", value: "50 clientes · 5 planes" },
    { label: "Módulos", value: "Clientes, membresías, asistencia, tienda y finanzas" },
    { label: "Asistencia", value: "Retención configurable de 60 días" },
    { label: "Tienda", value: "Categorías, impuestos, recibos PDF y cartera" },
    { label: "Recordatorios", value: "WhatsApp manual y correo puntual" },
    { label: "Acceso", value: "Administrador con roles y permisos" },
  ],
  flow: [
    {
      index: "01",
      title: "Crea tu cuenta",
      description: "Registra tu gimnasio y empieza con el plan gratuito, sin tarjeta.",
    },
    {
      index: "02",
      title: "Configura planes y clientes",
      description: "Define tus planes, registra clientes y cobra membresías en una sola operación.",
    },
    {
      index: "03",
      title: "Opera y retén",
      description: "Controla asistencias, ventas de tienda, pagos y clientes que necesitan seguimiento.",
    },
  ],
  roles: [
    {
      name: "ADMIN",
      description: "Clientes, planes, membresías, pagos, gastos, asistencia, tienda y reportes.",
    },
  ],
  screenshots: [
    {
      kind: "gym-dashboard",
      title: "Resumen del gimnasio",
      caption: "Clientes activos, vencimientos, clientes en riesgo y finanzas del mes.",
    },
    {
      kind: "gym-attendance",
      title: "Asistencia",
      caption: "Lista filtrable de clientes, registro editable y analítica de horas pico.",
    },
    {
      kind: "gym-retention",
      title: "Retención",
      caption: "Última visita, clientes en riesgo y recordatorios manuales por WhatsApp o correo.",
    },
    {
      kind: "gym-store",
      title: "Tienda",
      caption: "Productos, categorías, impuestos, ventas, recibos y cartera.",
    },
  ],
  plans: [
    freePlan(
      [
        "Hasta 50 clientes",
        "Hasta 5 planes de membresía",
        "Tienda y control de ventas incluidos",
        "Asistencia, retención, analítica y reportes",
        "Sin tarjeta de crédito",
      ],
      "Sin tarjeta. Empieza con tu comunidad y crece cuando lo necesites.",
      gymRegister,
    ),
  ],
  faq: [
    {
      question: "¿Nemkit Gym es realmente gratis?",
      answer:
        "Sí. El plan Gratuito es para siempre, sin tarjeta, e incluye hasta 50 clientes y 5 planes de membresía, además de asistencia, tienda y reportes.",
    },
    {
      question: "¿Qué incluye la tienda del gimnasio?",
      answer:
        "Productos con categorías, impuestos, control de stock, ventas de contado o fiadas, recibos PDF, abonos y cartera por cliente.",
    },
    {
      question: "¿Cómo funcionan los recordatorios?",
      answer:
        "Nemkit prepara el mensaje y abre WhatsApp con el texto listo para que el administrador lo envíe desde su propio WhatsApp. También puedes enviar un correo individual desde la ficha del cliente.",
    },
    {
      question: "¿Puedo congelar una membresía?",
      answer:
        "Sí. Puedes pausar una membresía activa por días con motivo, extender su fecha de fin y bloquear automáticamente la asistencia durante la pausa.",
    },
    {
      question: "¿Emite factura electrónica?",
      answer:
        "No. Los comprobantes son documentos internos de control. La facturación electrónica debe gestionarla el gimnasio con su proveedor autorizado.",
    },
  ],
};

export const PRODUCTS: ProductContent[] = [GYM];

export const PLATFORM_FEATURES = [
  {
    icon: "◈",
    title: "Pensado para negocios pequeños",
    description: "Precios accesibles, alcance por módulos y una propuesta que se ajusta a tu presupuesto.",
  },
  {
    icon: "⚡",
    title: "Agentes + revisión humana",
    description: "Aceleramos el desarrollo con inteligencia artificial y revisamos cada entrega antes de compartirla.",
  },
  {
    icon: "◷",
    title: "Entregables semanales",
    description: "Cada semana ves algo funcional, lo pruebas y ajustas prioridades con nosotros.",
  },
  {
    icon: "◎",
    title: "Empieza por un módulo",
    description: "Arrancamos por el proceso que más te cuesta y crecemos por etapas, sin pagar todo de una vez.",
  },
  {
    icon: "✳",
    title: "Base Nemkit",
    description: "Reutilizamos componentes probados para construir más rápido y a bajo costo.",
  },
  {
    icon: "✓",
    title: "Alcance y precio claros",
    description: "Cada sprint tiene entregables y precio definidos: sin costos ocultos ni letra menuda.",
  },
];

export const HOME_FAQ = [
  {
    question: "¿Qué procesos puedo automatizar?",
    answer:
      "Cobros, pedidos, reservas, catálogos, reportes, integraciones con correo o WhatsApp y cualquier tarea repetitiva que hoy haces en hojas de cálculo.",
  },
  {
    question: "¿Cuánto cuesta y en cuánto tiempo lo veo?",
    answer:
      "Empezamos con un diagnóstico sin costo y trabajamos por sprints con precio cerrado. El primer entregable funcional lo ves en semanas y pagas por avance.",
  },
  {
    question: "¿Trabajan con microempresas y pequeños negocios?",
    answer:
      "Sí. El servicio está pensado para emprendimientos, micro y pequeños negocios que quieren automatizar procesos a bajo costo y sin asumir el costo de una gran consultoría.",
  },
  {
    question: "¿Qué es NemGym y para quién es?",
    answer:
      "NemGym es nuestro producto para gimnasios y centros de entrenamiento: reúne clientes, membresías, asistencia, pagos, tienda y retención. Todas sus funciones están en la página de NemGym.",
  },
];
