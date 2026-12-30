import type { Metadata } from "next";
import { ListaBlog } from "@/components/blog/ListaBlog";
import { listarArticulos } from "@/lib/blog";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  titulo: "Blog de automatización e IA para pymes",
  descripcion:
    "Guías claras sobre automatización, inteligencia artificial, webs y SEO para dueños de pymes y negocios locales.",
  ruta: "/blog",
});

export default async function Blog() {
  return (
    <ListaBlog
      titulo="Ideas para que tu negocio trabaje solo"
      subtitulo="Guías cortas y claras, sin tecnicismos."
      articulos={await listarArticulos()}
    />
  );
}
