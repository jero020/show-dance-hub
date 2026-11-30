"use server";

import { randomBytes } from "node:crypto";
import * as seed from "@/data/seed";
import { supabaseServidor } from "@/lib/supabase";

export interface ResultadoMatricula {
  ok: boolean;
  errores?: Partial<Record<"nombre" | "documento" | "telefono" | "correo" | "sede" | "plan" | "datos" | "general", string>>;
  referencia?: string;
  plan?: { nombre: string; precio_cop: number };
  pago?: { enlace: string | null; instrucciones: string | null; whatsapp: string | null };
  demo?: boolean;
  valores?: Record<string, string>;
}

const texto = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

export async function enviarMatricula(_prev: ResultadoMatricula | null, fd: FormData): Promise<ResultadoMatricula> {
  // Campo trampa contra bots: los humanos no lo ven.
  if (texto(fd, "sitio_web")) return { ok: false, errores: { general: "No se pudo enviar." } };

  const v = {
    nombre: texto(fd, "nombre"),
    documento: texto(fd, "documento").replace(/[.\s]/g, ""),
    telefono: texto(fd, "telefono").replace(/[\s()-]/g, ""),
    correo: texto(fd, "correo").toLowerCase(),
    sede: texto(fd, "sede"),
    plan: texto(fd, "plan"),
    datos: texto(fd, "acepta_datos"),
  };

  const errores: ResultadoMatricula["errores"] = {};
  if (v.nombre.length < 3 || v.nombre.length > 120) errores.nombre = "Escribe tu nombre completo.";
  if (!/^[0-9A-Za-z]{5,15}$/.test(v.documento)) errores.documento = "Documento no válido (5 a 15 caracteres, sin puntos).";
  if (!/^\+?[0-9]{7,15}$/.test(v.telefono)) errores.telefono = "Teléfono no válido.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.correo) || v.correo.length > 160) errores.correo = "Correo no válido.";
  if (!v.sede) errores.sede = "Elige una sede.";
  if (!v.plan) errores.plan = "Elige un plan.";
  if (v.datos !== "si") errores.datos = "Debes autorizar el tratamiento de datos.";

  const sb = supabaseServidor();

  // Verifica plan y sede contra la fuente de datos (no confiar en el navegador).
  let plan: { nombre: string; precio_cop: number } | undefined;
  if (v.plan) {
    if (sb) {
      const { data } = await sb.from("planes").select("nombre, precio_cop").eq("id", v.plan).eq("activo", true).maybeSingle();
      plan = data ?? undefined;
    } else {
      plan = seed.planes.find((p) => p.id === v.plan);
    }
    if (!plan) errores.plan = "Ese plan no existe.";
  }
  if (v.sede && !sb && !seed.sedes.some((s) => s.id === v.sede)) errores.sede = "Esa sede no existe.";

  if (Object.keys(errores).length > 0) return { ok: false, errores, valores: v };

  const referencia = `SD-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${randomBytes(3).toString("hex").toUpperCase()}`;

  if (sb) {
    const { error } = await sb.from("matriculas").insert({
      referencia,
      nombre: v.nombre,
      documento: v.documento,
      telefono: v.telefono,
      correo: v.correo,
      sede_id: v.sede,
      plan_id: v.plan,
      valor_cop: plan!.precio_cop,
      acepta_datos: true,
    });
    if (error) {
      console.error("Error guardando matrícula", error);
      return { ok: false, errores: { general: "No pudimos guardar tu matrícula. Intenta de nuevo en un momento." }, valores: v };
    }
  }

  return {
    ok: true,
    referencia,
    plan,
    demo: !sb,
    pago: {
      enlace: process.env.PAGO_ENLACE || null,
      instrucciones: process.env.PAGO_INSTRUCCIONES || null,
      whatsapp: process.env.WHATSAPP_ACADEMIA || null,
    },
  };
}
