import type { ReactNode } from "react";
import { datosLegales } from "@/config/sitio";
import { fechaLarga } from "@/lib/texto";
import { Pagina } from "./Pagina";
import { Pendiente } from "./Pendiente";

export function PaginaLegal({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <Pagina>
      <div className="contenedor pt-32 pb-24 md:pt-44">
        <h1 className="t-pagina metal">{titulo}</h1>
        <p className="mt-5 text-sm">Última revisión: {fechaLarga(datosLegales.revision)}</p>
        <div className="prosa mt-12 max-w-3xl">{children}</div>
      </div>
    </Pagina>
  );
}

/** Lista de datos. Los que faltan se avisan en desarrollo y desaparecen en producción. */
export function DatosTitular({ datos }: { datos: [etiqueta: string, valor: string][] }) {
  return (
    <ul>
      {datos.map(([etiqueta, valor]) =>
        valor ? (
          <li key={etiqueta}>
            <strong>{etiqueta}:</strong> {valor}
          </li>
        ) : (
          <Pendiente key={etiqueta}>{`${etiqueta}: rellenar en src/config/sitio.ts`}</Pendiente>
        ),
      )}
    </ul>
  );
}
