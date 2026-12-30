import Link from "next/link";
import type { Articulo } from "@/lib/blog";
import { fechaCorta } from "@/lib/texto";
import { PortadaArticulo } from "./Portada";

function Datos({ articulo }: { articulo: Articulo }) {
  return (
    <p className="flex flex-wrap gap-x-4 text-sm">
      <span className="text-plata">{articulo.categoria}</span>
      <time dateTime={articulo.fecha}>{fechaCorta(articulo.fecha)}</time>
      <span className="max-sm:hidden">
        {articulo.minutos} min<span className="sr-only"> de lectura</span>
      </span>
    </p>
  );
}

export function TarjetaArticulo({
  articulo,
  destacado = false,
  nivel: Titulo = "h3",
}: {
  articulo: Articulo;
  destacado?: boolean;
  nivel?: "h2" | "h3";
}) {
  return (
    <article
      className={`tarjeta tarjeta-viva group flex h-full flex-col ${destacado ? "lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-center" : ""}`}
    >
      <div className={`overflow-hidden ${destacado ? "rounded-t-[9px] lg:rounded-l-[9px] lg:rounded-tr-none" : "rounded-t-[9px]"}`}>
        <PortadaArticulo articulo={articulo} />
      </div>
      <div className={`flex grow flex-col p-6 ${destacado ? "lg:p-10" : ""}`}>
        <Datos articulo={articulo} />
        <Titulo className={`mt-4 ${destacado ? "t-bloque lg:text-[1.6rem]" : "text-[1.02rem] leading-relaxed"}`}>
          <Link
            href={`/blog/${articulo.slug}`}
            className="after:absolute after:inset-0 after:z-[1] after:rounded-[inherit] hover:text-blanco"
          >
            {articulo.titulo}
          </Link>
        </Titulo>
        <p className="mt-3 text-[0.98rem]">{articulo.resumen}</p>
      </div>
    </article>
  );
}

/** Fila compacta: miniatura, datos y título. */
export function FilaArticulo({ articulo }: { articulo: Articulo }) {
  return (
    <article className="group relative grid grid-cols-[7rem_1fr] items-center gap-5 border-t border-separador py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
      <div className="overflow-hidden rounded-lg border border-separador">
        <PortadaArticulo articulo={articulo} />
      </div>
      <div>
        <Datos articulo={articulo} />
        <h3 className="mt-2.5 text-[0.95rem] leading-relaxed sm:text-[1.1rem]">
          <Link href={`/blog/${articulo.slug}`} className="after:absolute after:inset-0 hover:text-blanco">
            {articulo.titulo}
          </Link>
        </h3>
      </div>
    </article>
  );
}
