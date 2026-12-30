import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { IconoServicio } from "@/components/servicios/IconoServicio";
import type { Proyecto } from "@/content/proyectos";
import { buscarServicio } from "@/content/servicios";
import { capturasDe } from "@/lib/material";
import { Distintivo } from "./Distintivo";

const Demo = () => <span className="rounded border border-plata px-2 text-plata">Demo</span>;

/** Todas las tarjetas son iguales; cambian el dibujo y el icono según el tipo de proyecto. */
export function TarjetaProyecto({ proyecto }: { proyecto: Proyecto }) {
  const [captura] = capturasDe(proyecto.slug);
  return (
    <article className="tarjeta tarjeta-viva group flex h-full flex-col">
      <div className="relative aspect-[16/7] overflow-hidden rounded-t-[9px] border-b border-separador">
        {captura ? (
          <Image
            src={captura}
            alt={`Captura de ${proyecto.titulo}`}
            fill
            sizes="(min-width: 64rem) 25rem, (min-width: 40rem) 50vw, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <Distintivo slug={proyecto.servicio} />
        )}
      </div>
      <div className="flex grow flex-col p-6">
        <p className="flex flex-wrap items-center gap-2.5 text-sm">
          <IconoServicio slug={proyecto.servicio} className="size-[1.1rem] text-plata" />
          {buscarServicio(proyecto.servicio)?.nombre}
          {proyecto.demo && <Demo />}
        </p>
        <h2 className="mt-3 text-[1.02rem] leading-relaxed">
          <Link
            href={`/proyectos/${proyecto.slug}`}
            className="after:absolute after:inset-0 after:z-[1] after:rounded-[inherit] hover:text-blanco"
          >
            {proyecto.titulo}
          </Link>
        </h2>
        <p className="mt-2 text-[0.98rem]">{proyecto.resultado}</p>
        <p className="mt-auto pt-4 text-sm">{proyecto.cliente}</p>
      </div>
    </article>
  );
}

/** Lista de proyectos en una línea cada uno, para las páginas donde no son lo principal. */
export function ListaProyectos({ proyectos }: { proyectos: Proyecto[] }) {
  return (
    <ul className="mt-8 border-b border-separador">
      {proyectos.map((p) => (
        <li
          key={p.slug}
          data-entra=""
          className="fila-proyecto group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-5 border-t border-separador py-6 md:grid-cols-[auto_1fr_1.2fr_auto] md:gap-x-8"
        >
          <span className="grid size-11 place-items-center rounded-boton border border-borde text-plata transition-colors group-hover:border-plata group-hover:text-blanco">
            <IconoServicio slug={p.servicio} />
          </span>
          <div>
            <h3 className="text-[1rem] leading-relaxed md:text-[1.1rem]">
              <Link href={`/proyectos/${p.slug}`} className="after:absolute after:inset-0 hover:text-blanco">
                {p.titulo}
              </Link>
            </h3>
            <p className="mt-1 flex flex-wrap items-center gap-2.5 text-sm">
              {p.cliente}
              {p.demo && <Demo />}
            </p>
          </div>
          <p className="max-md:hidden">{p.resultado}</p>
          <ArrowUpRight
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-5 text-plata transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </li>
      ))}
    </ul>
  );
}
