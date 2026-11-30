import type { Metadata } from "next";
import { obtenerPlanes } from "@/lib/data";
import { FormularioMatricula } from "./FormularioMatricula";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Matrícula · Show Dance Hub" };

export default async function Matricula() {
  const { planes, sedes } = await obtenerPlanes();
  return (
    <div className="mx-auto max-w-3xl pt-10">
      <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
        Tu <span className="texto-degradado">matrícula</span>
      </h1>
      <p className="mt-3 text-texto-2">Elige tu plan, completa tus datos y recibe las instrucciones de pago al instante.</p>
      <div className="mt-8">
        <FormularioMatricula planes={planes} sedes={sedes} />
      </div>
    </div>
  );
}
