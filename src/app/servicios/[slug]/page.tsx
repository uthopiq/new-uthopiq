import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ListaProyectos } from "@/components/proyectos/TarjetaProyecto";
import { DiagramaPasos } from "@/components/servicios/DiagramaPasos";
import { Ejemplos } from "@/components/servicios/Ejemplos";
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

      <section className="pt-4 pb-20 md:pb-28" aria-labelledby="ejemplos">
        <div className="contenedor">
          <TituloSeccion id="ejemplos">Así te lo solucionamos</TituloSeccion>
          <Ejemplos ejemplos={servicio.ejemplos} />
        </div>
      </section>

      <FranjaAuditoria texto="¿Te encaja alguno? Te decimos gratis cómo sería en tu negocio." />

      {relacionados.length > 0 && (
        <section className="py-20 md:py-24" aria-labelledby="relacionado">
          <div className="contenedor">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <TituloSeccion id="relacionado">
                Ya lo hemos hecho
              </TituloSeccion>
              <Link href="/proyectos" className="enlace py-2">
                Ver todos los proyectos
              </Link>
            </div>
            <ListaProyectos proyectos={relacionados} />
          </div>
        </section>
      )}

      <LlamadaFinal />
    </Pagina>
  );
}
