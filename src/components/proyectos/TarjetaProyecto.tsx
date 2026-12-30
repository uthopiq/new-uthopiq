import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Proyecto } from "@/content/proyectos";
import { buscarServicio } from "@/content/servicios";
import { capturasDe } from "@/lib/material";
import { Esquema } from "./Esquema";

/** La imagen crece hasta ser la cabecera de la ficha gracias al nombre compartido. */
export function ImagenProyecto({ proyecto, cabecera = false }: { proyecto: Proyecto; cabecera?: boolean }) {
  const [captura] = capturasDe(proyecto.slug);
  return (
    <ViewTransition name={`proyecto-${proyecto.slug}`} share="crece" default="none">
      <div className={`relative overflow-hidden bg-carta ${cabecera ? "tarjeta aspect-[16/10] lg:aspect-[16/8]" : "aspect-[16/10]"}`}>
        {captura && !cabecera ? (
          <Image
            src={captura}
            alt={`Captura de ${proyecto.titulo}`}
            fill
            sizes="(min-width: 64rem) 50vw, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <Esquema proyecto={proyecto} />
        )}
      </div>
    </ViewTransition>
  );
}

export function TarjetaProyecto({
  proyecto,
  nivel: Titulo = "h3",
  className = "",
}: {
  proyecto: Proyecto;
  nivel?: "h2" | "h3";
  className?: string;
}) {
  return (
    <article
      className={`tarjeta tarjeta-viva group flex flex-col @4xl:grid @4xl:grid-cols-[1.5fr_1fr] @4xl:items-center ${className}`}
    >
      <div className="overflow-hidden rounded-t-[9px] border-b border-separador @4xl:rounded-l-[9px] @4xl:rounded-tr-none @4xl:border-r @4xl:border-b-0">
        <ImagenProyecto proyecto={proyecto} />
      </div>
      <div className="flex grow flex-col p-6 md:p-7 @4xl:p-10">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          <span>{proyecto.cliente}</span>
          <span aria-hidden="true" className="h-3 w-px rotate-[40deg] bg-gris" />
          <span>{buscarServicio(proyecto.servicio)?.nombre}</span>
          {proyecto.demo && (
            <span className="rounded border border-plata px-2 py-0.5 text-plata">Demo</span>
          )}
        </p>
        <Titulo className="t-bloque mt-4">
          <Link
            href={`/proyectos/${proyecto.slug}`}
            className="after:absolute after:inset-0 after:z-[1] after:rounded-[inherit] hover:text-blanco"
          >
            {proyecto.titulo}
          </Link>
        </Titulo>
        <p className="mt-3">{proyecto.resultado}</p>
      </div>
    </article>
  );
}
