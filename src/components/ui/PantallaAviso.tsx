import type { ReactNode } from "react";
import { TRAZO_HOJA } from "@/lib/hoja";

/** Pantalla común del 404 y de los errores. */
export function PantallaAviso({ titulo, texto, children }: { titulo: string; texto: string; children: ReactNode }) {
  return (
    <main id="contenido" tabIndex={-1} className="relative z-10 grid min-h-svh place-items-center overflow-hidden py-32">
      <svg aria-hidden="true" viewBox="0 0 1200 500" className="absolute top-1/2 left-1/2 w-[max(110vw,46rem)] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-35">
        <path d={TRAZO_HOJA} fill="url(#hoja-metal)" />
      </svg>
      <div className="contenedor relative text-center">
        <h1 className="t-pagina metal">{titulo}</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-plata">{texto}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">{children}</div>
      </div>
    </main>
  );
}
