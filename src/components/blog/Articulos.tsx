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
