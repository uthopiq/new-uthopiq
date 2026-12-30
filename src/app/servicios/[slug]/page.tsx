import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TarjetaProyecto } from "@/components/proyectos/TarjetaProyecto";
import { DiagramaPasos } from "@/components/servicios/DiagramaPasos";
import { Escena } from "@/components/servicios/Escena";
import { BotonAuditoria } from "@/components/ui/Boton";
import { TituloSeccion } from "@/components/ui/Cabeza";
import { JsonLd } from "@/components/ui/JsonLd";
import { FranjaAuditoria, LlamadaFinal } from "@/components/ui/LlamadaFinal";
import { Pagina } from "@/components/ui/Pagina";
import { proyectos } from "@/content/proyectos";
import { buscarServicio, servicios } from "@/content/servicios";
import { datosServicio, metadatos } from "@/lib/seo";

type Propiedades = PageProps<"/servicios/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () => servicios.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Propiedades): Promise<Metadata> {
  const servicio = buscarServicio((await params).slug);
  if (!servicio) return {};
  return metadatos({ ...servicio.seo, ruta: `/servicios/${servicio.slug}` });
}

export default async function PaginaServicio({ params }: Propiedades) {
  const servicio = buscarServicio((await params).slug);
  if (!servicio) notFound();
  const relacionados = proyectos.filter((p) => p.servicio === servicio.slug);

  return (
    <Pagina>
      <JsonLd datos={datosServicio(servicio)} />

      <section data-hoja="interior" className="pt-28 pb-16 md:pt-40 md:pb-24">
        <div className="contenedor grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h1 className="t-pagina metal">{servicio.titular}</h1>
            <p className="mt-6 max-w-lg text-lg text-plata">{servicio.subtitulo}</p>
            <BotonAuditoria className="mt-9" />
          </div>
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <Escena slug={servicio.slug} suelta />
          </div>
        </div>
      </section>

      <section className="border-t border-separador py-20 md:py-28" aria-labelledby="que-es">
        <div className="contenedor">
          <TituloSeccion id="que-es">Qué es</TituloSeccion>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-plata">{servicio.queEs}</p>
          <div className="mt-16">
            <DiagramaPasos pasos={servicio.pasos} />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="ejemplos">
        <div className="contenedor">
          <TituloSeccion id="ejemplos">Ejemplos concretos</TituloSeccion>
          <ul className="mt-12 border-t border-separador">
            {servicio.ejemplos.map((e) => (
              <li
                key={e.titulo}
                data-entra=""
                className="grid gap-x-10 gap-y-3 border-b border-separador py-8 md:grid-cols-[1.25fr_1fr_1fr] md:items-start"
              >
                <div>
                  <h3 className="t-bloque">{e.titulo}</h3>
                  <p className="mt-1.5 text-[0.95rem]">{e.sector}</p>
                </div>
                <p>{e.que}</p>
                <p className="text-plata">
                  <span className="sr-only">Qué ganas: </span>
                  {e.gana}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FranjaAuditoria texto="¿Te encaja alguno? Te decimos gratis cómo sería en tu negocio." />

      <section className="py-20 md:py-28" aria-labelledby="incluye">
        <div className="contenedor grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <div>
            <TituloSeccion id="incluye">Qué incluye</TituloSeccion>
            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
              {servicio.incluye.map((punto) => (
                <li key={punto} className="flex items-start gap-4 border-t border-separador py-5 text-plata">
                  <span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 rotate-[-40deg] bg-plata" />
                  {punto}
                </li>
              ))}
            </ul>
          </div>
          <dl className="self-start border-l border-plata pl-7">
            <dt className="font-titular text-[1.05rem] text-plata">Plazo</dt>
            <dd className="mt-2 text-lg">{servicio.plazo}</dd>
            {servicio.precio && (
              <>
                <dt className="mt-8 font-titular text-[1.05rem] text-plata">Precio</dt>
                <dd className="mt-2 text-lg">{servicio.precio}</dd>
              </>
            )}
          </dl>
        </div>
      </section>

      {relacionados.length > 0 && (
        <section className="pb-24" aria-labelledby="relacionado">
          <div className="contenedor">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <TituloSeccion id="relacionado">
                {relacionados.length === 1 ? "Un proyecto real" : "Proyectos relacionados"}
              </TituloSeccion>
              <Link href="/proyectos" className="enlace py-2">
                Ver todos los proyectos
              </Link>
            </div>
            <div className={`mt-10 grid gap-6 ${relacionados.length > 1 ? "lg:grid-cols-2" : "max-w-3xl"}`}>
              {relacionados.map((p) => (
                <TarjetaProyecto key={p.slug} proyecto={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <LlamadaFinal />
    </Pagina>
  );
}
