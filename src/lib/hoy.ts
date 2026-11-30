import type { Dia } from "./types";

/** Día de la semana actual en Colombia (1 = lunes ... 7 = domingo). */
export function diaDeHoy(): Dia {
  const nombre = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "America/Bogota" }).format(new Date());
  const mapa: Record<string, Dia> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
  return mapa[nombre] ?? 1;
}
