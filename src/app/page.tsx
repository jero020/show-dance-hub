import Link from "next/link";
import { Cartelera, type Filtros } from "@/components/Cartelera";
import { IconoCalendario, IconoFlecha, IconoTarjeta, IconoUbicacion } from "@/components/Iconos";
import { obtenerCartelera } from "@/lib/data";
import { diaDeHoy } from "@/lib/hoy";
import { FRANJAS, type Dia, type Franja } from "@/lib/types";

export const dynamic = "force-dynamic";

type Params = Promise<Record<string, string | string[] | undefined>>;

function uno(v: string | string[] | undefined): string | null {
  if (Array.isArray(v)) return v[0] ?? null;
  return v ?? null;
}

export default async function Inicio({ searchParams }: { searchParams: Params }) {
  const sp = await searchParams;
  const { clases, sedes, demo } = await obtenerCartelera();
  const hoy = diaDeHoy();

  const diaParam = uno(sp.dia);
  const diaNum = Number(diaParam);
  const dia: Dia | null =
    diaParam === "todos" ? null : diaNum >= 1 && diaNum <= 7 ? (diaNum as Dia) : hoy;
  const franja = uno(sp.franja);

  const iniciales: Filtros = {
    dia,
    sede: sedes.some((s) => s.id === uno(sp.sede)) ? uno(sp.sede) : null,
    franja: FRANJAS.some((f) => f.valor === franja) ? (franja as Franja) : null,
    profesor: uno(sp.profesor),
    estilo: uno(sp.estilo),
  };

  return (
    <>
      {demo && (
        <p className="mt-4 rounded-2xl border border-cian/30 bg-cian/10 px-4 py-2 text-xs text-cian">
          Modo demo: se muestran clases de ejemplo hasta conectar la base de datos.
        </p>
      )}

      <section className="pt-10 pb-8 sm:pt-16">
        <span className="vidrio inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm text-texto-2">
          <span className="size-1.5 rounded-full bg-rosa" aria-hidden />
          {sedes.length} sedes · {clases.length} clases a la semana
        </span>
        <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Encuentra tu clase y
          <br />
          <span className="texto-degradado">sal a bailar</span>
        </h1>
        <p className="mt-4 max-w-xl text-base text-texto-2 sm:text-lg">
          Consulta los horarios de Show Dance por sede, día, horario y profesor, y matricúlate en línea sin hacer filas.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#horarios" className="boton-degradado inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold">
            Ver horarios <IconoFlecha className="size-5" />
          </a>
          <Link href="/matricula" className="vidrio inline-flex items-center rounded-full px-6 py-3 font-semibold">
            Matricularme
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 sm:max-w-lg">
          <Acceso href="#horarios" Icono={IconoCalendario} titulo="Horarios" texto="Filtra por día" />
          <Acceso href="#horarios" Icono={IconoUbicacion} titulo="Sedes" texto={`${sedes.length} sedes`} />
          <Acceso href="/matricula" Icono={IconoTarjeta} titulo="Matrícula" texto="En línea" />
        </div>
      </section>

      <Cartelera clases={clases} sedes={sedes} iniciales={iniciales} hoy={hoy} />
    </>
  );
}

function Acceso({
  href,
  Icono,
  titulo,
  texto,
}: {
  href: string;
  Icono: (p: { className?: string }) => React.ReactNode;
  titulo: string;
  texto: string;
}) {
  return (
    <Link href={href} className="vidrio flex flex-col items-center rounded-3xl px-2 py-4 text-center">
      <span className="grid size-10 place-items-center rounded-xl bg-white/8 ring-1 ring-white/10">
        <Icono className="size-5 text-cian" />
      </span>
      <span className="mt-2 text-sm font-semibold">{titulo}</span>
      <span className="text-xs text-texto-2">{texto}</span>
    </Link>
  );
}
