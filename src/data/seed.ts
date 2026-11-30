// Datos de EJEMPLO. Reemplázalos por las clases reales de la academia
// (o configura Supabase y cárgalos con supabase/seed.sql).
import type { Clase, Plan, Sede } from "@/lib/types";

export const sedes: Sede[] = [
  { id: "sede-1", nombre: "Sede 1", direccion: "Dirección por confirmar", mapa_url: null },
  { id: "sede-2", nombre: "Sede 2", direccion: "Dirección por confirmar", mapa_url: null },
];

export const planes: Plan[] = [
  { id: "plan-2", nombre: "Mensual · 2 clases por semana", descripcion: "8 clases al mes en cualquier sede", precio_cop: 120000 },
  { id: "plan-3", nombre: "Mensual · 3 clases por semana", descripcion: "12 clases al mes en cualquier sede", precio_cop: 160000 },
  { id: "plan-libre", nombre: "Mensual · ilimitado", descripcion: "Todas las clases del mes", precio_cop: 220000 },
];

type Fila = [string, Clase["nivel"], string, string, Clase["dia"], string, number];

const filas: Fila[] = [
  ["Salsa", "Principiante", "Laura Gómez", "sede-1", 1, "18:00", 60],
  ["Urbano", "Intermedio", "Andrés Ríos", "sede-1", 1, "19:30", 90],
  ["Ballet", "Principiante", "Camila Restrepo", "sede-2", 1, "17:00", 60],
  ["Bachata", "Todos", "Juan Pérez", "sede-2", 1, "19:00", 60],
  ["Contemporáneo", "Intermedio", "Camila Restrepo", "sede-1", 2, "18:00", 90],
  ["Salsa", "Intermedio", "Laura Gómez", "sede-2", 2, "19:30", 60],
  ["Reguetón", "Todos", "Andrés Ríos", "sede-2", 2, "20:30", 60],
  ["Ballet", "Intermedio", "Camila Restrepo", "sede-1", 3, "07:00", 60],
  ["Urbano", "Principiante", "Andrés Ríos", "sede-2", 3, "18:00", 60],
  ["Bachata", "Intermedio", "Juan Pérez", "sede-1", 3, "19:30", 60],
  ["Salsa", "Avanzado", "Laura Gómez", "sede-1", 4, "19:00", 90],
  ["Contemporáneo", "Principiante", "Camila Restrepo", "sede-2", 4, "18:00", 60],
  ["Reguetón", "Todos", "Andrés Ríos", "sede-1", 4, "20:30", 60],
  ["Urbano", "Avanzado", "Andrés Ríos", "sede-1", 5, "18:30", 90],
  ["Salsa", "Principiante", "Juan Pérez", "sede-2", 5, "19:00", 60],
  ["Ballet", "Todos", "Camila Restrepo", "sede-1", 6, "09:00", 90],
  ["Salsa", "Todos", "Laura Gómez", "sede-2", 6, "10:00", 60],
  ["Urbano", "Principiante", "Andrés Ríos", "sede-2", 6, "14:00", 60],
  ["Bachata", "Principiante", "Juan Pérez", "sede-1", 6, "15:30", 60],
  ["Contemporáneo", "Avanzado", "Camila Restrepo", "sede-2", 7, "10:00", 90],
];

export const clases: Clase[] = filas.map(([estilo, nivel, profesor, sede_id, dia, hora_inicio, duracion_min], i) => ({
  id: `clase-${i + 1}`,
  estilo,
  nivel,
  profesor,
  sede_id,
  dia,
  hora_inicio,
  duracion_min,
}));
