import { Component, Input } from "@angular/core";
import type { ProductId, ProductScreenshot } from "../../content/products";

type VisualKind = ProductScreenshot["kind"];
type Tone = "ok" | "warn" | "danger" | "muted";

interface VisualMetric {
  label: string;
  value: string;
  hint: string;
  tone: Tone;
}

interface VisualRow {
  title: string;
  subtitle: string;
  value: string;
  tone: Tone;
}

interface VisualData {
  title: string;
  subtitle: string;
  metrics: VisualMetric[];
  rows: VisualRow[];
}

const VISUALS: Record<VisualKind, VisualData> = {
  "gym-dashboard": {
    title: "Resumen del gimnasio",
    subtitle: "Clientes, membresías y finanzas",
    metrics: [
      { label: "Clientes", value: "128", hint: "activos", tone: "ok" },
      { label: "Membresías", value: "96", hint: "vigentes", tone: "ok" },
      { label: "Por vencer", value: "8", hint: "esta semana", tone: "warn" },
    ],
    rows: [
      { title: "Ingresos del mes", subtitle: "Pagos y renovaciones", value: "$4.2M", tone: "ok" },
      { title: "Asistencias hoy", subtitle: "Registros de ingreso", value: "37", tone: "ok" },
      { title: "Clientes en riesgo", subtitle: "14+ días sin asistir", value: "6", tone: "warn" },
    ],
  },
  "gym-memberships": {
    title: "Membresías",
    subtitle: "Planes y vencimientos",
    metrics: [
      { label: "Activas", value: "96", hint: "vigentes", tone: "ok" },
      { label: "Congeladas", value: "3", hint: "en pausa", tone: "warn" },
      { label: "Vencidas", value: "12", hint: "por renovar", tone: "danger" },
    ],
    rows: [
      { title: "Juan Pérez · Mensual", subtitle: "Vence el 31 de diciembre", value: "Activa", tone: "ok" },
      { title: "Laura Gómez · Trimestral", subtitle: "Congelada hasta el 8 de enero", value: "Congelada", tone: "warn" },
      { title: "Carlos Ruiz · Semanal", subtitle: "Venció el 28 de diciembre", value: "Vencida", tone: "danger" },
    ],
  },
  "gym-attendance": {
    title: "Asistencia",
    subtitle: "Control de ingreso y analítica",
    metrics: [
      { label: "Hoy", value: "37", hint: "ingresos", tone: "ok" },
      { label: "Semana", value: "214", hint: "asistencias", tone: "ok" },
      { label: "Pico horario", value: "18:00", hint: "mayor demanda", tone: "warn" },
    ],
    rows: [
      { title: "Juan Pérez", subtitle: "Registrado por recepción", value: "08:12 a. m.", tone: "ok" },
      { title: "Laura Gómez", subtitle: "Membresía activa", value: "09:03 a. m.", tone: "ok" },
      { title: "Carlos Ruiz", subtitle: "Membresía vencida", value: "No elegible", tone: "danger" },
    ],
  },
  "gym-payments": {
    title: "Ingresos",
    subtitle: "Pagos y membresías",
    metrics: [
      { label: "Mes", value: "$4.2M", hint: "ingresos", tone: "ok" },
      { label: "Pagos", value: "84", hint: "registrados", tone: "muted" },
      { label: "Ganancia", value: "$2.7M", hint: "neta", tone: "ok" },
    ],
    rows: [
      { title: "Juan Pérez · Mensual", subtitle: "Efectivo · Hoy", value: "$120.000", tone: "ok" },
      { title: "Laura Gómez · Trimestral", subtitle: "Nequi · Ayer", value: "$300.000", tone: "ok" },
      { title: "Carlos Ruiz · Semanal", subtitle: "Transferencia · Ayer", value: "$45.000", tone: "ok" },
    ],
  },
  "gym-retention": {
    title: "Clientes y retención",
    subtitle: "Última visita y seguimiento",
    metrics: [
      { label: "En riesgo", value: "6", hint: "14+ días sin venir", tone: "warn" },
      { label: "Sin visitas", value: "4", hint: "sin registro reciente", tone: "danger" },
      { label: "Contactados", value: "9", hint: "esta semana", tone: "ok" },
    ],
    rows: [
      { title: "Juan Pérez", subtitle: "Última visita hace 20 días", value: "En riesgo", tone: "warn" },
      { title: "Laura Gómez", subtitle: "Recordatorio de vencimiento", value: "WhatsApp", tone: "ok" },
      { title: "Carlos Ruiz", subtitle: "Correo individual enviado", value: "Enviado", tone: "ok" },
    ],
  },
  "gym-store": {
    title: "Tienda del gimnasio",
    subtitle: "Productos, ventas y cartera",
    metrics: [
      { label: "Ventas hoy", value: "$182.000", hint: "14 tiquetes", tone: "ok" },
      { label: "Por cobrar", value: "$240.000", hint: "cartera", tone: "warn" },
      { label: "Stock bajo", value: "3", hint: "productos", tone: "danger" },
    ],
    rows: [
      { title: "Proteína whey × 2", subtitle: "Venta de contado · IVA incluido", value: "$180.000", tone: "ok" },
      { title: "Creatina monohidratada", subtitle: "Venta de contado · Recibo PDF", value: "$75.000", tone: "ok" },
      { title: "Venta fiada · Juan Pérez", subtitle: "Abono parcial recibido", value: "Pendiente", tone: "warn" },
    ],
  },
};

@Component({
  selector: "app-product-visual",
  standalone: true,
  templateUrl: "./product-visual.component.html",
  styleUrl: "./product-visual.component.css",
})
export class ProductVisualComponent {
  @Input({ required: true }) kind!: VisualKind;
  @Input() productId: ProductId = "gym";

  get data(): VisualData {
    return VISUALS[this.kind];
  }
}
