import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TarjetaArticulo } from "@/components/blog/Articulos";
import { BarraProgreso } from "@/components/blog/BarraProgreso";
import { Compartir } from "@/components/blog/Compartir";
import { PortadaArticulo } from "@/components/blog/Portada";
import { TituloSeccion } from "@/components/ui/Cabeza";
import { JsonLd } from "@/components/ui/JsonLd";
import { LlamadaFinal } from "@/components/ui/LlamadaFinal";
import { Migas } from "@/components/ui/Migas";
import { Pagina } from "@/components/ui/Pagina";
import { sitio } from "@/config/sitio";
import { slugCategoria } from "@/content/categorias";
import { buscarServicio } from "@/content/servicios";
import { buscarArticulo, contenidoDe, listarArticulos, relacionados } from "@/lib/blog";
import { datosMigas, metadatos, urlAbsoluta } from "@/lib/seo";
import { fechaLarga } from "@/lib/texto";

type Propiedades = PageProps<"/blog/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = async () =>
  (await listarArticulos()).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Propiedades): Promise<Metadata> {
  const articulo = await buscarArticulo((await params).slug);
  if (!articulo) return {};
  return metadatos({
    titulo: articulo.titulo,
    descripcion: articulo.resumen,
    ruta: `/blog/${articulo.slug}`,
    articulo: { fecha: articulo.fecha, autor: articulo.autor },
  });
}

export default async function PaginaArticulo({ params }: Propiedades) {
  const articulo = await buscarArticulo((await params).slug);
  if (!articulo) notFound();
  const Contenido = await contenidoDe(articulo.slug);
  const servicio = buscarServicio(articulo.servicio);
  const ruta = `/blog/${articulo.slug}`;
  const migas = [
    { nombre: "Blog", ruta: "/blog" },
    { nombre: articulo.categoria, ruta: `/blog/categoria/${slugCategoria(articulo.categoria)}` },
    { nombre: articulo.titulo, ruta },
  ];

  return (
    <Pagina>
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: articulo.titulo,
          description: articulo.resumen,
          datePublished: articulo.fecha,
          inLanguage: "es",
          author: { "@type": "Person", name: articulo.autor },
          publisher: { "@type": "Organization", name: sitio.nombre, url: sitio.url },
          image: urlAbsoluta(`${ruta}/opengraph-image`),
          mainEntityOfPage: urlAbsoluta(ruta),
        }}
      />
      <JsonLd datos={datosMigas(migas)} />
      <BarraProgreso />

      <article>
        <header className="contenedor pt-28 md:pt-36">
          <Migas migas={migas} />
          <h1 className="metal max-w-4xl text-[clamp(1.35rem,0.95rem+1.9vw,2.4rem)] leading-snug">
            {articulo.titulo}
          </h1>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-plata">{articulo.autor}</span>
            <span aria-hidden="true" className="h-3 w-px rotate-[40deg] bg-gris" />
            <time dateTime={articulo.fecha}>{fechaLarga(articulo.fecha)}</time>
            <span aria-hidden="true" className="h-3 w-px rotate-[40deg] bg-gris" />
            <span>{articulo.minutos} min de lectura</span>
          </p>
          <div className="tarjeta mt-10 overflow-hidden">
            <PortadaArticulo articulo={articulo} principal />
          </div>
        </header>

        <div className="contenedor mt-14 grid gap-12 lg:grid-cols-[15rem_minmax(0,42rem)] lg:gap-20">
          <aside className="self-start lg:sticky lg:top-32">
            <nav aria-label="En este artículo">
              <p className="mb-3 font-medium text-plata">En este artículo</p>
              <ul className="border-l border-separador text-[0.95rem]">
                {articulo.indice.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="block py-1.5 pl-4 leading-snug hover:text-blanco">
                      {h.texto}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          <div>
            <div id="texto-articulo" className="prosa">
              <Contenido />
            </div>
            {servicio && (
              <Link
                href={`/servicios/${servicio.slug}`}
                className="tarjeta tarjeta-viva group mt-12 flex items-center justify-between gap-6 p-6"
              >
                <span>
                  <span className="block font-titular text-[1.02rem] text-plata">{servicio.nombre}</span>
                  <span className="mt-1.5 block">{servicio.tarjeta}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-6 shrink-0 text-plata transition-transform group-hover:translate-x-1"
                />
              </Link>
            )}
            <div className="mt-10">
              <Compartir titulo={articulo.titulo} url={urlAbsoluta(ruta)} />
            </div>
          </div>
        </div>
      </article>

      <section className="contenedor py-24" aria-labelledby="sigue-leyendo">
        <TituloSeccion id="sigue-leyendo">Sigue leyendo</TituloSeccion>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {(await relacionados(articulo)).map((a) => (
            <li key={a.slug}>
              <TarjetaArticulo articulo={a} />
            </li>
          ))}
        </ul>
      </section>
      <LlamadaFinal />
    </Pagina>
  );
}
