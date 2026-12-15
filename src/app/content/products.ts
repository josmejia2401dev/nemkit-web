import { environment } from "../../environments/environment";
import { contactMailto } from "./contact";

export type ProductId = "inventory" | "restaurant" | "gym";

export interface ProductFeature {
  icon: string;
  title: string;
  description: string;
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
  kind: "dashboard" | "pos" | "layaways" | "deliveries" | "kitchen" | "tables" | "order" | "gym-dashboard" | "gym-memberships" | "gym-attendance" | "gym-payments";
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

export interface PlanNotify {
  label: string;
  href: string;
}

export interface ProductPlan {
  id: "gratuito" | "basico" | "avanzado";
  name: string;
  price: string;
  period: string;
  tagline: string;
  badge?: string;
  limits: string[];
  benefits?: string[];
  note: string;
  highlight?: boolean;
  cta: PlanCta;
  notify?: PlanNotify;
}

export interface ProductContent {
  id: ProductId;
  name: string;
  slug: string;
  eyebrow: string;
  tagline: string;
  description: string;
  accent: "inventory" | "restaurant" | "gym";
  appUrl: string;
  loginUrl: string;
  registerUrl: string;
  heroBullets: string[];
  audience: string[];
  features: ProductFeature[];
  flow: FlowStep[];
  roles: ProductRole[];
  screenshots: ProductScreenshot[];
  plans: ProductPlan[];
  faq: ProductFaq[];
}

const trim = (url: string): string => url.replace(/\/$/, "");

const inventoryApp = trim(environment.inventoryAppUrl);
const restaurantApp = trim(environment.restaurantAppUrl);
const gymApp = trim(environment.gymAppUrl);

const inventoryRegister = `${inventoryApp}/register`;
const restaurantRegister = `${restaurantApp}/register`;
const gymRegister = `${gymApp}/register`;

/**
 * Planes pagos del portal.
 *
 * `available: false` los publica como "Próximamente": las tarjetas muestran
 * precio y beneficios, pero no hay compra ni cobro automático todavía.
 */
export const BASIC_PLAN = {
  id: "basico",
  name: "Básico",
  price: "$3.500",
  period: "COP / mes",
  available: false,
  badge: "Próximamente · Estamos adecuando todo",
  tagline: "Misma app, servidores dedicados y más velocidad.",
  benefits: [
    "Servidores dedicados: más fluidez y disponibilidad",
    "El doble de límites que el plan gratuito",
    "Soporte básico",
    "Las mismas funciones del plan gratuito",
  ],
  note: "Precio por producto: cada uno se paga por separado. Pago mensual, sin permanencia.",
  subject: "Quiero el plan Básico de Nemkit",
  notifySubject: "Avísame cuando el plan Básico esté disponible",
} as const;

export const ADVANCED_PLAN = {
  id: "avanzado",
  name: "Avanzado",
  price: "$7.500",
  period: "COP / mes",
  available: false,
  badge: "Próximamente · Estamos adecuando todo",
  tagline: "Más acompañamiento, pide funcionalidades.",
  benefits: [
    "Soporte prioritario",
    "Puedes solicitar funcionalidades o características que necesite tu negocio. * Sujeto a capacidad.",
  ],
  note: "Precio por producto: cada uno se paga por separado. Pago mensual, sin permanencia.",
  subject: "Quiero el plan Avanzado de Nemkit",
  notifySubject: "Avísame cuando el plan Avanzado esté disponible",
} as const;

export const PAID_PLAN_NOTIFY = {
  label: "Avísame cuando esté disponible",
  href: contactMailto(BASIC_PLAN.notifySubject),
};

const freePlan = (limits: string[], note: string, registerUrl: string): ProductPlan => ({
  id: "gratuito",
  name: "Gratuito",
  price: "$0",
  period: "para siempre",
  tagline: "Lo esencial para operar desde el primer día, sin tarjeta.",
  limits,
  note,
  cta: { label: "Empezar gratis", href: registerUrl },
});

const paidPlan = (
  base: typeof BASIC_PLAN | typeof ADVANCED_PLAN,
  productName: string,
  limits: string[],
): ProductPlan => ({
  id: base.id,
  name: base.name,
  price: base.price,
  period: base.period,
  tagline: base.tagline,
  badge: base.badge,
  limits,
  benefits: [...base.benefits],
  note: base.note,
  cta: base.available
    ? {
        label: `Solicitar plan ${base.name}`,
        href: contactMailto(`${base.subject} · ${productName}`),
      }
    : { label: `Solicitar plan ${base.name}` },
  notify: base.available
    ? undefined
    : {
        label: "Avísame cuando esté disponible",
        href: contactMailto(base.notifySubject),
      },
});

export const INVENTORY: ProductContent = {
  id: "inventory",
  name: "Nemkit Inventory",
  slug: "inventory",
  eyebrow: "RETAIL · DISPONIBLE",
  tagline: "Vende simple. Controla todo.",
  description:
    "La tienda que necesitas: productos, stock, compras, caja, domicilios y plan separe sin preparación de pedidos. El cliente elige, el vendedor asesora y la caja cobra.",
  accent: "inventory",
  appUrl: inventoryApp,
  loginUrl: `${inventoryApp}/login`,
  registerUrl: inventoryRegister,
  heroBullets: [
    "Ventas de mostrador con cliente opcional",
    "Stock, compras, proveedores y movimientos",
    "Domicilios con seguimiento del courier",
    "Plan separe con 0 % y entrega inmediata",
  ],
  audience: [
    "Tiendas de barrio",
    "Papelerías y ferreterías",
    "Boutiques y regalos",
    "Tiendas de velas",
    "Locales con caja y vendedores",
    "Negocios con domicilios",
  ],
  features: [
    {
      icon: "▦",
      title: "Productos y stock",
      description: "Catálogo simple con precios, códigos, existencias mínimas y alertas de agotados.",
    },
    {
      icon: "⇧",
      title: "Compras y proveedores",
      description: "Registra entradas de mercancía y mantén el costo y las existencias al día.",
    },
    {
      icon: "▤",
      title: "Ventas y caja",
      description: "Crea la venta, cobra en caja y entrega en el mismo acto. Sin pasos innecesarios.",
    },
    {
      icon: "⌁",
      title: "Domicilios",
      description: "Asigna un domiciliario y sigue el pedido desde pendiente hasta entregado.",
    },
    {
      icon: "★",
      title: "Plan separe",
      description: "Reserva productos, recibe abonos y permite llevar con 0 % sin autorización de un administrador.",
    },
    {
      icon: "◎",
      title: "Clientes",
      description: "Cliente opcional en mostrador e historial disponible para domicilios y plan separe.",
    },
    {
      icon: "↗",
      title: "Reportes",
      description: "Ventas, inventario, movimientos, cancelaciones y flujo de caja por período.",
    },
    {
      icon: "⚿",
      title: "Equipo y roles",
      description: "Administrador, cajero, vendedor y domiciliario, cada uno con su alcance.",
    },
  ],
  flow: [
    {
      index: "01",
      title: "El vendedor crea el pedido",
      description: "Elige productos, cantidades y, si hace falta, los datos del cliente y la entrega.",
    },
    {
      index: "02",
      title: "La caja cobra",
      description: "El cajero registra el pago. El stock ya quedó descontado con la venta.",
    },
    {
      index: "03",
      title: "Entrega en tienda o domicilio",
      description: "En mostrador se entrega al pagar. En domicilio el courier marca en camino y entregado.",
    },
  ],
  roles: [
    { name: "ADMIN", description: "Catálogo, compras, caja, reportes, empleados y plan separe." },
    { name: "CAJERO", description: "Ventas, cobros, plan separe, domicilios y clientes." },
    { name: "VENDEDOR", description: "Crea pedidos, asesora y gestiona clientes." },
    { name: "DOMICILIARIO", description: "Solo sus domicilios asignados." },
  ],
  screenshots: [
    { kind: "dashboard", title: "Resumen del negocio", caption: "Stock, alertas, ventas y actividad reciente." },
    { kind: "pos", title: "Venta y cobro", caption: "Productos, cliente opcional y pago en caja." },
    { kind: "layaways", title: "Plan separe", caption: "Abonos, saldo y entrega inmediata con 0 %." },
    { kind: "deliveries", title: "Domicilios", caption: "Courier, estado y evidencia de entrega." },
  ],
  plans: [
    freePlan(
      ["7 empleados", "50 productos", "30 contactos", "1 foto por producto", "20 productos con fotos"],
      "Sin tarjeta. Empieza con lo básico y crece cuando lo necesites.",
      inventoryRegister,
    ),
    paidPlan(BASIC_PLAN, "Inventory", ["14 empleados", "100 productos", "60 contactos", "2 fotos por producto", "40 productos con fotos"]),
    paidPlan(ADVANCED_PLAN, "Inventory", ["40 empleados", "200 productos", "1000 contactos", "2 fotos por producto", "50 productos con fotos"]),
  ],
  faq: [
    {
      question: "¿Necesito registrar un cliente en cada venta?",
      answer: "No. En mostrador el cliente es opcional. Para domicilios y plan separe sí se solicita para tener contacto y trazabilidad.",
    },
    {
      question: "¿Cómo funciona el catálogo público con fotos?",
      answer: "Cada producto puede tener 1 foto en el plan Gratuito (hasta 20 productos con fotos), 2 fotos en el plan Básico (hasta 40 productos con fotos) o 2 fotos en el plan Avanzado (hasta 50 productos con fotos). Las imágenes se optimizan en el navegador, pesan máximo 1 MB y se guardan en la base de datos.",
    },
    {
      question: "¿Inventory tiene cocina o preparación de pedidos?",
      answer: "No. Inventory es retail simple: el pedido se crea, se cobra y se entrega. Para cocina y mesas está Nemkit Restaurant.",
    },
    {
      question: "¿Puedo separar un producto con 0 %?",
      answer: "Sí. Plan separe permite 0 % de abono inicial y entrega inmediata sin autorización de un administrador.",
    },
    {
      question: "¿Maneja domicilios?",
      answer: "Sí. Puedes asignar un domiciliario y seguir el estado del pedido hasta la entrega.",
    },
  ],
};

export const RESTAURANT: ProductContent = {
  id: "restaurant",
  name: "Nemkit Restaurant",
  slug: "restaurant",
  eyebrow: "RESTAURANTE · DISPONIBLE",
  tagline: "Mesas, cocina y pedidos en un solo flujo.",
  description:
    "El flujo completo del restaurante: mesas, comandas, cocina, meseros, cocineros, recetas y domicilios. Cada pedido avanza hasta que la cocina lo prepara y el cliente lo recibe.",
  accent: "restaurant",
  appUrl: restaurantApp,
  loginUrl: `${restaurantApp}/login`,
  registerUrl: restaurantRegister,
  heroBullets: [
    "Mesas y comandas",
    "Cocina: pendiente, preparando y listo",
    "Meseros y cocineros con roles propios",
    "Domicilios sincronizados con cocina",
  ],
  audience: [
    "Restaurantes",
    "Cafeterías",
    "Cocinas de comedor",
    "Negocios con mesas",
    "Restaurantes con domicilios",
    "Cocinas con recetas",
  ],
  features: [
    {
      icon: "🍽",
      title: "Mesas",
      description: "Crea tus mesas y consulta cuáles están libres o en uso en tiempo real.",
    },
    {
      icon: "▤",
      title: "Comandas",
      description: "Cada pedido nace como comanda y conserva sus ítems, notas y responsable.",
    },
    {
      icon: "👨‍🍳",
      title: "Cocina",
      description: "La cocina avanza de pendiente a preparando y listo, sin mezclar cobro ni reparto.",
    },
    {
      icon: "📖",
      title: "Recetas e insumos",
      description: "Asocia insumos a los platos para descontar stock automáticamente al vender.",
    },
    {
      icon: "⌁",
      title: "Domicilios",
      description: "La cocina marca listo y el domiciliario continúa con en camino y entregado.",
    },
    {
      icon: "▦",
      title: "Inventario",
      description: "Productos simples, insumos, compras, proveedores y movimientos en el mismo sistema.",
    },
    {
      icon: "↗",
      title: "Caja y reportes",
      description: "Cobra en caja y consulta ventas, inventario, cancelaciones y flujo de caja.",
    },
    {
      icon: "⚿",
      title: "Equipo y roles",
      description: "Administrador, cajero, vendedor, mesero, cocinero, domiciliario y bodega.",
    },
  ],
  flow: [
    {
      index: "01",
      title: "Se toma el pedido",
      description: "El mesero o la caja registra la comanda con mesa, cliente y productos.",
    },
    {
      index: "02",
      title: "La cocina prepara",
      description: "La comanda pasa de pendiente a preparando y luego a lista.",
    },
    {
      index: "03",
      title: "Se entrega y cobra",
      description: "En sitio se entrega en la mesa; en domicilio el courier marca en camino y entregado.",
    },
  ],
  roles: [
    { name: "ADMIN", description: "Toda la operación, configuración, reportes y equipo." },
    { name: "CAJERO", description: "Cobros, ventas, domicilios y clientes." },
    { name: "VENDEDOR", description: "Pedidos, clientes y domicilios." },
    { name: "MESERO", description: "Mesas, pedidos y seguimiento de comandas." },
    { name: "COCINERO", description: "Solo el tablero de preparación de cocina." },
    { name: "DOMICILIARIO", description: "Solo sus domicilios asignados." },
    { name: "BODEGA", description: "Productos, compras, proveedores y movimientos." },
  ],
  screenshots: [
    { kind: "kitchen", title: "Tablero de cocina", caption: "Comandas pendientes, en preparación y listas." },
    { kind: "tables", title: "Mesas", caption: "Ocupación y pedidos activos por mesa." },
    { kind: "order", title: "Comanda", caption: "Ítems, notas, responsable y estado de cobro." },
    { kind: "deliveries", title: "Domicilios", caption: "Cocina lista y reparto en camino." },
  ],
  plans: [
    freePlan(
      ["5 empleados", "30 productos", "40 contactos", "1 foto por producto", "20 productos con fotos"],
      "Sin tarjeta. Ideal para empezar a ordenar mesas, cocina y pedidos.",
      restaurantRegister,
    ),
    paidPlan(BASIC_PLAN, "Restaurant", ["10 empleados", "60 productos", "80 contactos", "2 fotos por producto", "40 productos con fotos"]),
    paidPlan(ADVANCED_PLAN, "Restaurant", ["50 empleados", "250 productos", "1200 contactos", "2 fotos por producto", "50 productos con fotos"]),
  ],
  faq: [
    {
      question: "¿Cómo funciona el menú público con fotos?",
      answer: "Cada producto puede tener 1 foto en el plan Gratuito (hasta 20 productos con fotos), 2 fotos en el plan Básico (hasta 40 productos con fotos) o 2 fotos en el plan Avanzado (hasta 50 productos con fotos). Las imágenes se optimizan en el navegador, pesan máximo 1 MB y se guardan en la base de datos; además puedes compartir el menú o un producto.",
    },
    {
      question: "¿Restaurant incluye cocina?",
      answer: "Sí. La cocina es el centro del flujo: recibe comandas y avanza pendiente, preparando y listo.",
    },
    {
      question: "¿Puedo manejar mesas y domicilios?",
      answer: "Sí. Las mesas se usan en sitio y los domicilios se sincronizan con el estado de cocina.",
    },
    {
      question: "¿Maneja recetas e insumos?",
      answer: "Sí. Los platos pueden tener receta para descontar insumos del inventario al vender.",
    },
    {
      question: "¿Restaurant tiene plan separe?",
      answer: "No en el MVP. Plan separe pertenece a Nemkit Inventory. Restaurant se enfoca en mesas, cocina y pedidos.",
    },
  ],
};


export const GYM: ProductContent = {
  id: "gym",
  name: "Nemkit Gym",
  slug: "gym",
  eyebrow: "GIMNASIO · DISPONIBLE",
  tagline: "Tu gimnasio, en movimiento.",
  description:
    "Clientes, planes, membresías, pagos, gastos y asistencia en un solo lugar. Controla quién está activo, qué debe pagar y cuándo entra, sin hojas de cálculo.",
  accent: "gym",
  appUrl: gymApp,
  loginUrl: `${gymApp}/login`,
  registerUrl: gymRegister,
  heroBullets: [
    "Clientes y membresías con vencimiento automático",
    "Pagos, ingresos y gastos del mes",
    "Asistencia con búsqueda rápida",
    "Notificaciones por correo a tus clientes",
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
      title: "Clientes",
      description: "Maestro compartido de clientes con documento, teléfono, correo y consentimiento para promociones.",
    },
    {
      icon: "▤",
      title: "Planes",
      description: "Crea planes diarios, semanales, mensuales, trimestrales o anuales con precio y duración.",
    },
    {
      icon: "◷",
      title: "Membresías",
      description: "Asigna, renueva y consulta vigencias. El sistema calcula activas, programadas y vencidas.",
    },
    {
      icon: "↗",
      title: "Ingresos",
      description: "Registra el pago y la membresía en una sola operación, con método de pago y trazabilidad.",
    },
    {
      icon: "⌁",
      title: "Gastos",
      description: "Controla arriendo, servicios, nómina, equipos y mantenimiento por fecha y categoría.",
    },
    {
      icon: "✓",
      title: "Asistencia",
      description: "Busca al cliente por documento, nombre o código y registra su ingreso validando la vigencia.",
    },
    {
      icon: "✉",
      title: "Notificaciones",
      description: "Envía campañas por correo solo a clientes activos que autorizaron comunicaciones.",
    },
    {
      icon: "◎",
      title: "Dashboard y reportes",
      description: "Clientes activos, vencimientos, membresías por plan, ingresos, gastos y ganancia neta.",
    },
  ],
  flow: [
    {
      index: "01",
      title: "Registra al cliente",
      description: "Crea la ficha con documento, contacto y consentimiento para promociones.",
    },
    {
      index: "02",
      title: "Asigna un plan y cobra",
      description: "El pago crea la membresía y calcula la fecha de vencimiento automáticamente.",
    },
    {
      index: "03",
      title: "Controla el ingreso",
      description: "Busca al cliente y registra la asistencia; el sistema valida que la membresía esté vigente.",
    },
  ],
  roles: [
    { name: "ADMIN", description: "Clientes, planes, membresías, pagos, gastos, asistencia y reportes." },
  ],
  screenshots: [
    { kind: "gym-dashboard", title: "Resumen del gimnasio", caption: "Clientes activos, vencimientos y finanzas del mes." },
    { kind: "gym-memberships", title: "Membresías", caption: "Planes, fechas y renovaciones." },
    { kind: "gym-attendance", title: "Asistencia", caption: "Búsqueda rápida y registro de ingreso." },
    { kind: "gym-payments", title: "Ingresos", caption: "Pagos que crean o renuevan membresías." },
  ],
  plans: [
    freePlan(
      ["50 clientes", "5 planes"],
      "Sin tarjeta. Empieza con tu comunidad y crece cuando lo necesites.",
      gymRegister,
    ),
    paidPlan(BASIC_PLAN, "Gym", ["100 clientes", "10 planes"]),
    paidPlan(ADVANCED_PLAN, "Gym", ["1000 clientes", "20 planes"]),
  ],
  faq: [
    {
      question: "¿Gym maneja clases o entrenadores?",
      answer: "El MVP se enfoca en clientes, planes, membresías, pagos, gastos y asistencia. La gestión de clases y entrenadores queda para una siguiente etapa.",
    },
    {
      question: "¿Cómo controla los vencimientos?",
      answer: "Cada membresía tiene fecha de inicio y fin. El sistema calcula automáticamente si está activa, programada o vencida.",
    },
    {
      question: "¿Puedo renovar antes de que venza?",
      answer: "Sí. Puedes renovar de inmediato o programar la nueva membresía desde el día siguiente al vencimiento.",
    },
    {
      question: "¿Emite factura electrónica?",
      answer: "No. Los comprobantes son documentos internos de control. La facturación electrónica debe gestionarla el gimnasio con su proveedor autorizado.",
    },
  ],
};

export const PRODUCTS: ProductContent[] = [INVENTORY, RESTAURANT, GYM];

export const PLATFORM_FEATURES = [
  {
    icon: "⚿",
    title: "Cuentas y roles",
    description: "Un administrador, cajeros, vendedores y el equipo operativo con permisos claros.",
  },
  {
    icon: "◎",
    title: "Empleados",
    description: "Cada persona entra con su propio acceso; no se comparten contraseñas.",
  },
  {
    icon: "▦",
    title: "Multiempresa",
    description: "Cada negocio ve solo su información, sus productos y sus movimientos.",
  },
  {
    icon: "↗",
    title: "Reportes",
    description: "Indicadores y consultas por período para decidir con datos del negocio.",
  },
  {
    icon: "✓",
    title: "Seguridad",
    description: "Sesiones, refresh tokens y permisos por rol en cada operación.",
  },
  {
    icon: "✳",
    title: "Base Nemkit",
    description: "La misma base técnica para los tres productos; cada app evoluciona por separado.",
  },
];

export const HOME_FAQ = [
  {
    question: "¿Cuál producto elijo?",
    answer: "Inventory si vendes productos; Restaurant si tienes mesas y cocina; Gym si gestionas clientes, membresías y asistencia.",
  },
  {
    question: "¿Puedo tener más de un producto?",
    answer: "Sí, pero son productos y cuentas independientes. Cada uno tiene su propio registro y su propia operación.",
  },
  {
    question: "¿Qué cambia con los planes Básico y Avanzado?",
    answer:
      "Las funciones son las mismas. El plan Básico corre en servidores dedicados, duplica los límites del gratuito y suma soporte básico. El plan Avanzado amplía aún más los límites y suma soporte prioritario y acompañamiento para funcionalidades a medida. Cada producto se paga por separado y ambos están próximamente disponibles.",
  },
  {
    question: "¿Puedo subir de plan después?",
    answer:
      "Sí. Empiezas gratis y, cuando el plan Básico o Avanzado esté disponible, lo activas sobre la misma cuenta: tus datos y tu operación se mantienen.",
  },
];
