"use client";

import { useActionState, useEffect } from "react";
import { IconoCheck } from "@/components/Iconos";
import type { Plan, Sede } from "@/lib/types";
import { formatoCOP } from "@/lib/types";
import { enviarMatricula, type ResultadoMatricula } from "./acciones";

export function FormularioMatricula({ planes, sedes }: { planes: Plan[]; sedes: Sede[] }) {
  const [estado, accion, enviando] = useActionState<ResultadoMatricula | null, FormData>(enviarMatricula, null);

  useEffect(() => {
    if (estado?.ok) window.scrollTo({ top: 0 });
  }, [estado]);

  if (estado?.ok) return <Confirmacion r={estado} />;

  const e = estado?.errores ?? {};
  const val = estado?.valores ?? {};

  return (
    <form action={accion} noValidate className="space-y-6">
      <fieldset>
        <legend className="mb-3 font-display text-lg font-semibold">1. Elige tu plan</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {planes.map((p, i) => (
            <label
              key={p.id}
              className="vidrio relative flex cursor-pointer flex-col rounded-3xl p-4 ring-cian/70 transition has-checked:bg-cian/10 has-checked:ring-2"
            >
              <input
                type="radio"
                name="plan"
                value={p.id}
                defaultChecked={val.plan ? val.plan === p.id : i === 0}
                className="sr-only"
              />
              <span className="font-semibold">{p.nombre}</span>
              <span className="mt-1 text-sm text-texto-2">{p.descripcion}</span>
              <span className="mt-3 font-display text-2xl font-bold">{formatoCOP(p.precio_cop)}</span>
            </label>
          ))}
        </div>
        <Error msg={e.plan} />
      </fieldset>

      <fieldset className="vidrio space-y-4 rounded-3xl p-4 sm:p-6">
        <legend className="sr-only">2. Tus datos</legend>
        <p className="font-display text-lg font-semibold" aria-hidden>
          2. Tus datos
        </p>
        <Campo nombre="nombre" etiqueta="Nombre completo" autoComplete="name" valor={val.nombre} error={e.nombre} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo nombre="documento" etiqueta="Documento de identidad" inputMode="numeric" valor={val.documento} error={e.documento} />
          <Campo nombre="telefono" etiqueta="Celular (WhatsApp)" tipo="tel" autoComplete="tel" valor={val.telefono} error={e.telefono} />
        </div>
        <Campo nombre="correo" etiqueta="Correo" tipo="email" autoComplete="email" valor={val.correo} error={e.correo} />
        <div>
          <label htmlFor="sede" className="mb-1.5 block text-sm font-medium">
            Sede principal
          </label>
          <select
            id="sede"
            name="sede"
            defaultValue={val.sede ?? ""}
            aria-invalid={!!e.sede}
            className="min-h-12 w-full rounded-2xl border border-white/15 bg-white/5 px-4 text-base outline-none focus:border-cian"
          >
            <option value="" disabled>
              Elige una sede
            </option>
            {sedes.map((s) => (
              <option key={s.id} value={s.id} className="bg-fondo">
                {s.nombre}
              </option>
            ))}
          </select>
          <Error msg={e.sede} />
        </div>
        {/* Campo trampa anti-bots */}
        <div aria-hidden className="hidden">
          <input name="sitio_web" tabIndex={-1} autoComplete="off" />
        </div>
        <label className="flex items-start gap-3 text-sm text-texto-2">
          <input type="checkbox" name="acepta_datos" value="si" className="mt-0.5 size-5 accent-[var(--cian)]" />
          <span>
            Autorizo a Show Dance a tratar mis datos personales para gestionar mi matrícula, de acuerdo con la Ley 1581 de
            2012.
          </span>
        </label>
        <Error msg={e.datos} />
      </fieldset>

      <Error msg={e.general} />

      <div className="sticky bottom-24 sm:static">
        <button
          type="submit"
          disabled={enviando}
          className="boton-degradado min-h-13 w-full rounded-full px-6 font-bold shadow-lg shadow-black/40 disabled:opacity-60"
        >
          {enviando ? "Enviando…" : "Continuar al pago"}
        </button>
      </div>
    </form>
  );
}

function Campo({
  nombre,
  etiqueta,
  tipo = "text",
  valor,
  error,
  autoComplete,
  inputMode,
}: {
  nombre: string;
  etiqueta: string;
  tipo?: string;
  valor?: string;
  error?: string;
  autoComplete?: string;
  inputMode?: "numeric";
}) {
  return (
    <div>
      <label htmlFor={nombre} className="mb-1.5 block text-sm font-medium">
        {etiqueta}
      </label>
      <input
        id={nombre}
        name={nombre}
        type={tipo}
        defaultValue={valor}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={!!error}
        aria-describedby={error ? `${nombre}-error` : undefined}
        className="min-h-12 w-full rounded-2xl border border-white/15 bg-white/5 px-4 text-base outline-none placeholder:text-texto-2 focus:border-cian aria-invalid:border-red-400"
      />
      <Error id={`${nombre}-error`} msg={error} />
    </div>
  );
}

function Error({ msg, id }: { msg?: string; id?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm text-red-400">
      {msg}
    </p>
  );
}

function Confirmacion({ r }: { r: ResultadoMatricula }) {
  const mensaje = encodeURIComponent(
    `Hola, acabo de registrar mi matrícula en Show Dance Hub. Referencia: ${r.referencia}. Plan: ${r.plan?.nombre}.`,
  );
  const wa = r.pago?.whatsapp ? `https://wa.me/${r.pago.whatsapp.replace(/\D/g, "")}?text=${mensaje}` : null;

  return (
    <div className="vidrio rounded-3xl p-6 text-center sm:p-8" role="status">
      <span className="boton-degradado mx-auto grid size-14 place-items-center rounded-full">
        <IconoCheck className="size-7" />
      </span>
      <h2 className="mt-4 font-display text-2xl font-bold">¡Matrícula registrada!</h2>
      <p className="mt-2 text-texto-2">
        Tu referencia es <strong className="font-mono text-texto">{r.referencia}</strong>. Guárdala para cualquier consulta.
      </p>
      {r.plan && (
        <p className="mt-4 text-lg">
          {r.plan.nombre}: <strong className="font-display">{formatoCOP(r.plan.precio_cop)}</strong>
        </p>
      )}

      <div className="mt-6 space-y-3 text-left">
        <h3 className="font-display text-lg font-semibold">Cómo pagar</h3>
        {r.pago?.instrucciones ? (
          <p className="whitespace-pre-line text-sm text-texto-2">{r.pago.instrucciones}</p>
        ) : (
          <p className="text-sm text-texto-2">
            La academia te contactará para indicarte el medio de pago. Tu matrícula queda activa cuando confirmen el pago.
          </p>
        )}
        {r.pago?.enlace && (
          <a
            href={r.pago.enlace}
            target="_blank"
            rel="noreferrer"
            className="boton-degradado flex min-h-12 items-center justify-center rounded-full font-bold"
          >
            Pagar en línea
          </a>
        )}
        {wa && (
          <a href={wa} target="_blank" rel="noreferrer" className="vidrio flex min-h-12 items-center justify-center rounded-full font-semibold">
            Enviar comprobante por WhatsApp
          </a>
        )}
      </div>
      {r.demo && (
        <p className="mt-6 text-xs text-cian">Modo demo: esta matrícula no se guardó porque la base de datos aún no está conectada.</p>
      )}
    </div>
  );
}
