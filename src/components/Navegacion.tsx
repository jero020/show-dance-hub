"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconoCalendario, IconoTarjeta } from "./Iconos";

const enlaces = [
  { href: "/", etiqueta: "Horarios", Icono: IconoCalendario },
  { href: "/matricula", etiqueta: "Matrícula", Icono: IconoTarjeta },
];

export function NavSuperior() {
  const ruta = usePathname();
  return (
    <header className="sticky top-0 z-30 pt-[env(safe-area-inset-top)] border-b border-white/10 bg-fondo/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Show Dance Hub, inicio">
          <span className="boton-degradado grid size-9 place-items-center rounded-xl font-display text-lg font-extrabold">S</span>
          <span className="font-display text-lg font-bold tracking-tight">
            Show Dance <span className="texto-degradado">Hub</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 sm:flex" aria-label="Principal">
          {enlaces.map(({ href, etiqueta }) => {
            const activo = ruta === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={activo ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activo ? "bg-white/10 text-texto ring-1 ring-white/15" : "text-texto-2 hover:text-texto"
                }`}
              >
                {etiqueta}
              </Link>
            );
          })}
        </nav>
        <Link href="/matricula" className="boton-degradado hidden rounded-full px-4 py-2 text-sm font-bold sm:inline-block">
          Matricularme
        </Link>
      </div>
    </header>
  );
}

export function NavInferior() {
  const ruta = usePathname();
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex justify-around rounded-full border border-white/12 bg-[#171a2b]/90 p-1.5 shadow-xl shadow-black/50 backdrop-blur-xl sm:hidden"
    >
      {enlaces.map(({ href, etiqueta, Icono }) => {
        const activo = ruta === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={activo ? "page" : undefined}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition ${
              activo ? "bg-white/12 text-texto" : "text-texto-2"
            }`}
          >
            <Icono className={`size-5 ${activo ? "text-cian" : ""}`} />
            {etiqueta}
          </Link>
        );
      })}
    </nav>
  );
}
