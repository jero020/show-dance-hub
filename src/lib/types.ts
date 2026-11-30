export type Dia = 1 | 2 | 3 | 4 | 5 | 6 | 7; // 1 = lunes ... 7 = domingo

export interface Sede {
  id: string;
  nombre: string;
  direccion: string;
  mapa_url: string | null;
}

export interface Clase {
  id: string;
  estilo: string;
  nivel: "Principiante" | "Intermedio" | "Avanzado" | "Todos";
  profesor: string;
  sede_id: string;
  dia: Dia;
  hora_inicio: string; // "18:30"
  duracion_min: number;
}

export interface Plan {
  id: string;
  nombre: string;
  descripcion: string;
  precio_cop: number;
}

export const DIAS: { valor: Dia; corto: string; largo: string }[] = [
  { valor: 1, corto: "Lun", largo: "Lunes" },
  { valor: 2, corto: "Mar", largo: "Martes" },
  { valor: 3, corto: "Mié", largo: "Miércoles" },
  { valor: 4, corto: "Jue", largo: "Jueves" },
  { valor: 5, corto: "Vie", largo: "Viernes" },
  { valor: 6, corto: "Sáb", largo: "Sábado" },
  { valor: 7, corto: "Dom", largo: "Domingo" },
];

export type Franja = "manana" | "tarde" | "noche";

export const FRANJAS: { valor: Franja; etiqueta: string }[] = [
  { valor: "manana", etiqueta: "Mañana" },
  { valor: "tarde", etiqueta: "Tarde" },
  { valor: "noche", etiqueta: "Noche" },
];

export function franjaDe(hora: string): Franja {
  const h = Number(hora.slice(0, 2));
  if (h < 12) return "manana";
  if (h < 18) return "tarde";
  return "noche";
}

export function horaFin(hora: string, duracionMin: number): string {
  const [h, m] = hora.split(":").map(Number);
  const total = h * 60 + m + duracionMin;
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

export function formatoCOP(valor: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(valor);
}
