import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListaBlog } from "@/components/blog/ListaBlog";
import { buscarCategoria, categorias } from "@/content/categorias";
import { listarArticulos } from "@/lib/blog";
import { metadatos } from "@/lib/seo";

type Propiedades = PageProps<"/blog/categoria/[categoria]">;

export const dynamicParams = false;
export const generateStaticParams = () => categorias.map((c) => ({ categoria: c.slug }));

export async function generateMetadata({ params }: Propiedades): Promise<Metadata> {
  const categoria = buscarCategoria((await params).categoria);
  if (!categoria) return {};
  return metadatos({
    titulo: `${categoria.nombre}: artículos para pymes`,
    descripcion: `${categoria.descripcion} Artículos del blog de Uthopiq para pymes y negocios locales.`,
    ruta: `/blog/categoria/${categoria.slug}`,
  });
}

export default async function BlogCategoria({ params }: Propiedades) {
  const categoria = buscarCategoria((await params).categoria);
  if (!categoria) notFound();
  const articulos = (await listarArticulos()).filter((a) => a.categoria === categoria.nombre);
  return (
    <ListaBlog
      titulo={categoria.nombre}
      subtitulo={categoria.descripcion}
      articulos={articulos}
      activa={categoria.slug}
    />
  );
}
