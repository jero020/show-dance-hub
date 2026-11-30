import "server-only";
import * as seed from "@/data/seed";
import { supabaseServidor } from "@/lib/supabase";
import type { Clase, Plan, Sede } from "@/lib/types";

export interface Cartelera {
  sedes: Sede[];
  clases: Clase[];
  demo: boolean;
}

export async function obtenerCartelera(): Promise<Cartelera> {
  const sb = supabaseServidor();
  if (!sb) return { sedes: seed.sedes, clases: seed.clases, demo: true };

  const [sedes, clases] = await Promise.all([
    sb.from("sedes").select("id, nombre, direccion, mapa_url").order("nombre"),
    sb
      .from("clases")
      .select("id, estilo, nivel, profesor, sede_id, dia, hora_inicio, duracion_min")
      .eq("activa", true)
      .order("dia")
      .order("hora_inicio"),
  ]);
  if (sedes.error) throw sedes.error;
  if (clases.error) throw clases.error;

  return {
    sedes: sedes.data as Sede[],
    clases: (clases.data as Clase[]).map((c) => ({ ...c, hora_inicio: c.hora_inicio.slice(0, 5) })),
    demo: false,
  };
}

export async function obtenerPlanes(): Promise<{ planes: Plan[]; sedes: Sede[]; demo: boolean }> {
  const sb = supabaseServidor();
  if (!sb) return { planes: seed.planes, sedes: seed.sedes, demo: true };
  const [planes, sedes] = await Promise.all([
    sb.from("planes").select("id, nombre, descripcion, precio_cop").eq("activo", true).order("precio_cop"),
    sb.from("sedes").select("id, nombre, direccion, mapa_url").order("nombre"),
  ]);
  if (planes.error) throw planes.error;
  if (sedes.error) throw sedes.error;
  return { planes: planes.data as Plan[], sedes: sedes.data as Sede[], demo: false };
}
