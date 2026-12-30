import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Esquema } from "@/components/proyectos/Esquema";
import { ListaProyectos } from "@/components/proyectos/TarjetaProyecto";
import { IconoServicio } from "@/components/servicios/IconoServicio";
import { BotonAuditoria } from "@/components/ui/Boton";
import { TituloSeccion } from "@/components/ui/Cabeza";
import { FranjaAuditoria, LlamadaFinal } from "@/components/ui/LlamadaFinal";
import { MarcoNavegador } from "@/components/ui/Marcos";
import { Migas } from "@/components/ui/Migas";
import { Pagina } from "@/components/ui/Pagina";
import { Pendiente } from "@/components/ui/Pendiente";
import { buscarProyecto, proyectos } from "@/content/proyectos";
import { buscarServicio } from "@/content/servicios";
import { capturasDe } from "@/lib/material";
import { metadatos } from "@/lib/seo";

type Propiedades = PageProps<"/proyectos/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () => proyectos.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Propiedades): Promise<Metadata> {
  const proyecto = buscarProyecto((await params).slug);
  if (!proyecto) return {};
  return metadatos({
    titulo: proyecto.titulo,
    descripcion: `${proyecto.problema} ${proyecto.solucion}`,
    ruta: `/proyectos/${proyecto.slug}`,
  });
}

export default async function FichaProyecto({ params }: Propiedades) {
  const proyecto = buscarProyecto((await params).slug);
  if (!proyecto) notFound();
  const servicio = buscarServicio(proyecto.servicio);
  const capturas = capturasDe(proyecto.slug);
  const otros = proyectos.filter((p) => p.slug !== proyecto.slug);

  const relato = [
    { titulo: "El problema", texto: proyecto.problema },
    { titulo: "Qué hicimos", texto: proyecto.solucion },
    { titulo: "El resultado", texto: proyecto.resultado },
  ];

  return (
    <Pagina>
      <section className="pt-28 md:pt-36">
        <div className="contenedor">
          <Migas
            migas={[
              { nombre: "Proyectos", ruta: "/proyectos" },
              { nombre: proyecto.titulo, ruta: `/proyectos/${proyecto.slug}` },
            ]}
          />
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <h1 className="t-pagina metal">{proyecto.titulo}</h1>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                {servicio && (
                  <>
                    <IconoServicio slug={servicio.slug} className="size-5 text-plata" />
                    <Link href={`/servicios/${servicio.slug}`} className="enlace">
                      {servicio.nombre}
                    </Link>
                    <span aria-hidden="true" className="h-3 w-px rotate-[40deg] bg-gris" />
                  </>
                )}
                {proyecto.cliente}
                {proyecto.demo && (
                  <span className="rounded border border-plata px-2 py-0.5 text-sm text-plata">Demo</span>
                )}
              </p>
              <BotonAuditoria className="mt-9" />
            </div>
            <div className="tarjeta aspect-[16/10] overflow-hidden">
              <Esquema proyecto={proyecto} />
            </div>
          </div>
        </div>
      </section>

      <section className="contenedor py-20 md:py-28" aria-label="El proyecto, paso a paso">
        <div className="grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-separador">
          {relato.map((r) => (
            <div key={r.titulo} data-entra="" className="md:px-8 md:first:pl-0 md:last:pr-0">
              <h2 className="t-bloque">{r.titulo}</h2>
              <p className="mt-4 text-lg">{r.texto}</p>
            </div>
          ))}
        </div>
        {capturas.length > 0 ? (
          <ul className="mt-20 grid gap-8 lg:grid-cols-2">
            {capturas.map((captura, i) => (
              <li key={captura} className={i === 0 ? "lg:col-span-2" : ""}>
                <MarcoNavegador>
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={captura}
                      alt={`${proyecto.titulo}: captura ${i + 1}`}
                      fill
                      sizes="(min-width: 80rem) 76rem, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </MarcoNavegador>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 empty:hidden">
            <Pendiente>{`Capturas en public/proyectos/${proyecto.slug}/1.webp, 2.webp…`}</Pendiente>
          </div>
        )}
      </section>

      <FranjaAuditoria texto="¿Te pasa algo parecido? Te decimos gratis cómo resolverlo." />

      <section className="py-20 md:py-28" aria-labelledby="otros">
        <div className="contenedor">
          <TituloSeccion id="otros">Otros proyectos</TituloSeccion>
          <ListaProyectos proyectos={otros} />
        </div>
      </section>
      <LlamadaFinal />
    </Pagina>
  );
}
