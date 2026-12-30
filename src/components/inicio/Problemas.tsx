import type { ReactNode } from "react";
import { TituloSeccion } from "@/components/ui/Cabeza";
import { problemas } from "@/content/inicio";

type Tipo = (typeof problemas)[number]["tipo"];

const base = "border border-[#3a424d] bg-[#0f1318]";
const linea = "block h-1 bg-[#5f6774]";

/** Piezas sueltas de cada problema. Se ven ordenadas; la animación las parte de un desorden. */
const piezas: Record<Tipo, ReactNode[]> = {
  facturas: Array.from({ length: 4 }, (_, i) => (
    <span key={i} className={`${base} block h-20 w-full p-2`}>
      <span className="mb-2 block h-1.5 w-1/2 bg-plata" />
      <span className={`${linea} mb-1.5 w-full`} />
      <span className={`${linea} mb-1.5 w-full`} />
      <span className={`${linea} w-2/3`} />
    </span>
  )),
  mensajes: ["w-3/4", "w-full", "w-2/3", "w-5/6"].map((ancho, i) => (
    <span
      key={ancho}
      className={`${base} flex h-9 items-center gap-2 rounded-md rounded-bl-none px-2.5 ${ancho}`}
    >
      <span className={`${linea} grow`} />
      <span className={`size-2 shrink-0 rounded-full ${i === 3 ? "bg-blanco" : "bg-plata"}`} />
    </span>
  )),
  hojas: Array.from({ length: 4 }, (_, i) => (
    <span key={i} className={`${base} grid h-[4.5rem] grid-cols-3 gap-px bg-[#3a424d] p-px`}>
      {Array.from({ length: 12 }, (_, c) => (
        <span key={c} className={(c * 5 + i * 3) % 7 === 0 ? "bg-gris" : "bg-[#0f1318]"} />
      ))}
    </span>
  )),
  web: [
    <span key="barra" className={`${base} flex h-6 w-full items-center gap-1 px-2`}>
      <span className="size-1.5 rounded-full bg-[#5f6774]" />
      <span className="size-1.5 rounded-full bg-[#5f6774]" />
    </span>,
    <span key="foto" className={`${base} block h-16 w-full`} />,
    <span key="texto" className={`${base} block w-full space-y-1.5 p-2.5`}>
      <span className={`${linea} w-full`} />
      <span className={`${linea} w-1/2`} />
    </span>,
    <span key="visitas" className={`${base} block w-full px-2.5 py-1.5 text-xs text-plata`}>
      0 mensajes nuevos
    </span>,
  ],
};

const disposicion: Record<Tipo, string> = {
  facturas: "grid grid-cols-2 gap-2",
  mensajes: "flex flex-col items-start gap-2",
  hojas: "grid grid-cols-2 gap-2",
  web: "flex flex-col gap-1.5",
};

export function Problemas() {
  return (
    <section data-hoja="problemas" data-problemas="" className="seccion overflow-x-clip" aria-labelledby="problemas">
      <div className="contenedor">
        <TituloSeccion id="problemas">¿Te suena?</TituloSeccion>
        <ul className="mt-12 grid divide-separador border-y border-separador max-lg:divide-y md:mt-16 lg:grid-cols-4 lg:divide-x">
          {problemas.map(({ tipo, texto }) => (
            <li
              key={tipo}
              data-columna=""
              className="grid grid-cols-[8.5rem_1fr] items-center gap-6 py-7 sm:grid-cols-[12rem_1fr] lg:flex lg:flex-col lg:items-stretch lg:justify-between lg:gap-10 lg:px-7 lg:py-10 lg:first:pl-0 lg:last:pr-0"
            >
              <div aria-hidden="true" className={`lg:h-44 lg:content-start ${disposicion[tipo]}`}>
                {piezas[tipo].map((pieza, i) => (
                  <span key={i} data-pieza="" className="block w-full">
                    {pieza}
                  </span>
                ))}
              </div>
              <h3 data-texto="" className="t-bloque -mx-2 bg-fondo/85 px-2 py-1">
                {texto}
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
