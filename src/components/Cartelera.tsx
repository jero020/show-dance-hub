"use client";

import { useMemo, useState } from "react";
import type { Clase, Dia, Franja, Sede } from "@/lib/types";
import { DIAS, FRANJAS, franjaDe, horaFin } from "@/lib/types";
import { IconoPersona, IconoReloj, IconoUbicacion } from "./Iconos";

export interface Filtros {
  dia: Dia | null; // null = todos los días
  sede: string | null;
  franja: Franja | null;
  profesor: string | null;
  estilo: string | null;
}

const CLAVES: Record<keyof Filtros, string> = {
  dia: "dia",
  sede: "sede",
  franja: "franja",
  profesor: "profesor",
  estilo: "estilo",
};

function sincronizarURL(f: Filtros) {
  const p = new URLSearchParams();
  (Object.keys(CLAVES) as (keyof Filtros)[]).forEach((k) => {
    const v = f[k];
    if (v !== null) p.set(CLAVES[k], String(v));
  });
  if (f.dia === null) p.set("dia", "todos");
  const qs = p.toString();
  window.history.replaceState(null, "", qs ? `?${qs}#horarios` : "#horarios");
}

export function Cartelera({
  clases,
  sedes,
  iniciales,
  hoy,
}: {
  clases: Clase[];
  sedes: Sede[];
  iniciales: Filtros;
  hoy: Dia;
}) {
  const [f, setF] = useState<Filtros>(iniciales);
  const [abierto, setAbierto] = useState(false);

  const profesores = useMemo(() => [...new Set(clases.map((c) => c.profesor))].sort(), [clases]);
  const estilos = useMemo(() => [...new Set(clases.map((c) => c.estilo))].sort(), [clases]);
  const nombreSede = useMemo(() => new Map(sedes.map((s) => [s.id, s])), [sedes]);

  const cambiar = <K extends keyof Filtros>(k: K, v: Filtros[K]) => {
    const nuevo = { ...f, [k]: v };
    setF(nuevo);
    sincronizarURL(nuevo);
  };

  const limpiar = () => {
    const nuevo: Filtros = { dia: f.dia, sede: null, franja: null, profesor: null, estilo: null };
    setF(nuevo);
    sincronizarURL(nuevo);
  };

  const filtradas = clases
    .filter(
      (c) =>
        (f.dia === null || c.dia === f.dia) &&
        (f.sede === null || c.sede_id === f.sede) &&
        (f.franja === null || franjaDe(c.hora_inicio) === f.franja) &&
        (f.profesor === null || c.profesor === f.profesor) &&
        (f.estilo === null || c.estilo === f.estilo),
    )
    .sort((a, b) => a.dia - b.dia || a.hora_inicio.localeCompare(b.hora_inicio));

  const activos = [f.sede, f.franja, f.profesor, f.estilo].filter((v) => v !== null).length;

  // Agrupa por día cuando se ven todos los días
  const grupos = DIAS.map((d) => ({ dia: d, clases: filtradas.filter((c) => c.dia === d.valor) })).filter(
    (g) => g.clases.length > 0,
  );

  return (
    <section id="horarios" aria-labelledby="titulo-horarios" className="scroll-mt-20">
      <div className="flex items-end justify-between gap-4">
        <h2 id="titulo-horarios" className="font-display text-2xl font-bold sm:text-3xl">
          Horarios
        </h2>
        <p className="text-sm text-texto-2" aria-live="polite">
          {filtradas.length} {filtradas.length === 1 ? "clase" : "clases"}
        </p>
      </div>

      {/* Selector de día */}
      <div className="sin-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4" role="tablist" aria-label="Día">
        <ChipDia activo={f.dia === null} onClick={() => cambiar("dia", null)}>
          Todos
        </ChipDia>
        {DIAS.map((d) => (
          <ChipDia key={d.valor} activo={f.dia === d.valor} onClick={() => cambiar("dia", d.valor)}>
            {d.valor === hoy ? "Hoy" : d.corto}
          </ChipDia>
        ))}
      </div>

      {/* Filtros */}
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          aria-controls="panel-filtros"
          className="vidrio rounded-full px-4 py-2 text-sm font-semibold"
        >
          Filtros{activos > 0 ? ` · ${activos}` : ""}
        </button>
        {activos > 0 && (
          <button type="button" onClick={limpiar} className="rounded-full px-3 py-2 text-sm text-cian">
            Limpiar
          </button>
        )}
        <div className="sin-scrollbar flex gap-2 overflow-x-auto">
          {sedes.map((s) => (
            <Chip key={s.id} activo={f.sede === s.id} onClick={() => cambiar("sede", f.sede === s.id ? null : s.id)}>
              {s.nombre}
            </Chip>
          ))}
        </div>
      </div>

      {abierto && (
        <div id="panel-filtros" className="vidrio mt-3 grid gap-4 rounded-3xl p-4 sm:grid-cols-3">
          <Grupo titulo="Horario">
            {FRANJAS.map((fr) => (
              <Chip
                key={fr.valor}
                activo={f.franja === fr.valor}
                onClick={() => cambiar("franja", f.franja === fr.valor ? null : fr.valor)}
              >
                {fr.etiqueta}
              </Chip>
            ))}
          </Grupo>
          <Grupo titulo="Estilo">
            {estilos.map((e) => (
              <Chip key={e} activo={f.estilo === e} onClick={() => cambiar("estilo", f.estilo === e ? null : e)}>
                {e}
              </Chip>
            ))}
          </Grupo>
          <Grupo titulo="Profesor">
            {profesores.map((p) => (
              <Chip key={p} activo={f.profesor === p} onClick={() => cambiar("profesor", f.profesor === p ? null : p)}>
                {p}
              </Chip>
            ))}
          </Grupo>
        </div>
      )}

      {/* Lista */}
      <div className="mt-6 space-y-6">
        {filtradas.length === 0 ? (
          <div className="vidrio rounded-3xl p-6 text-center">
            <p className="font-semibold">No hay clases con estos filtros.</p>
            <p className="mt-1 text-sm text-texto-2">Prueba otro día, otra sede o quita algún filtro.</p>
            {activos > 0 && (
              <button type="button" onClick={limpiar} className="mt-4 rounded-full px-4 py-2 text-sm font-semibold text-cian">
                Quitar filtros
              </button>
            )}
          </div>
        ) : (
          grupos.map((g) => (
            <div key={g.dia.valor}>
              {f.dia === null && (
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-texto-2">{g.dia.largo}</h3>
              )}
              <ul className="grid gap-3 sm:grid-cols-2">
                {g.clases.map((c) => {
                  const sede = nombreSede.get(c.sede_id);
                  return (
                    <li key={c.id} className="vidrio flex gap-4 rounded-3xl p-4">
                      <div className="flex w-16 shrink-0 flex-col items-start">
                        <span className="font-display text-2xl font-bold tabular-nums leading-none">{c.hora_inicio}</span>
                        <span className="mt-1 text-xs tabular-nums text-texto-2">a {horaFin(c.hora_inicio, c.duracion_min)}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-lg font-semibold">{c.estilo}</span>
                          <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-texto-2">{c.nivel}</span>
                        </div>
                        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-texto-2">
                          <IconoPersona className="size-4 text-cian" /> {c.profesor}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-texto-2">
                          <IconoUbicacion className="size-4 text-cian" />
                          {sede?.mapa_url ? (
                            <a href={sede.mapa_url} target="_blank" rel="noreferrer" className="underline decoration-white/30 underline-offset-2">
                              {sede.nombre}
                            </a>
                          ) : (
                            sede?.nombre
                          )}
                          <span aria-hidden>·</span>
                          <IconoReloj className="size-4 text-cian" /> {c.duracion_min} min
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

function ChipDia({ activo, onClick, children }: { activo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={activo}
      onClick={onClick}
      className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition ${
        activo ? "boton-degradado" : "vidrio text-texto-2"
      }`}
    >
      {children}
    </button>
  );
}

function Chip({ activo, onClick, children }: { activo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      onClick={onClick}
      className={`min-h-10 shrink-0 rounded-full px-3.5 text-sm transition ${
        activo ? "bg-cian/20 font-semibold text-cian ring-1 ring-cian/60" : "bg-white/6 text-texto-2 ring-1 ring-white/10"
      }`}
    >
      {children}
    </button>
  );
}

function Grupo({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-texto-2">{titulo}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}
