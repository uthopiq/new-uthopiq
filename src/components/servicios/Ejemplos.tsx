import { Timer } from "lucide-react";
import type { Ejemplo } from "@/content/servicios";
import { Ilustracion } from "./Ilustracion";

/** Ejemplos animados, alternando el lado del dibujo, con lo que ahorra cada uno. */
export function Ejemplos({ ejemplos }: { ejemplos: Ejemplo[] }) {
  return (
    <ul className="mt-14 grid gap-20 md:gap-28">
      {ejemplos.map((e, i) => (
        <li key={e.id} className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className={`tarjeta overflow-hidden p-4 sm:p-8 ${i % 2 ? "lg:order-2" : ""}`}>
            <Ilustracion id={e.id} />
          </div>
          <div>
            <h3 className="t-bloque">{e.titulo}</h3>
            <p className="mt-2 text-[0.95rem]">{e.sector}</p>
            <p className="mt-5 text-lg text-plata">{e.que}</p>
            <dl className="mt-7 grid gap-x-8 gap-y-4 border-t border-separador pt-5 sm:grid-cols-2">
              <div>
                <dt className="text-sm">Antes</dt>
                <dd className="mt-1">{e.antes}</dd>
              </div>
              <div>
                <dt className="text-sm">Ahora</dt>
                <dd className="mt-1 text-plata">{e.ahora}</dd>
              </div>
            </dl>
            <div data-entra="" className="mt-7 flex gap-4 border-l border-plata bg-carta py-4 pr-4 pl-5">
              <Timer aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-6 shrink-0 text-blanco" />
              <div>
                <p className="font-medium text-blanco">Lo que te ahorras</p>
                <p className="mt-1 text-plata">{e.cuenta}</p>
                <p className="mt-1 text-sm">Cálculo de ejemplo. En la auditoría hacemos el tuyo.</p>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
