import { buscarArticulo, listarArticulos } from "@/lib/blog";
import { imagenCompartir, tamanoCompartir } from "@/lib/compartir";

export const alt = "Portada del artículo";
export const size = tamanoCompartir;
export const contentType = "image/png";

export const generateStaticParams = async () =>
  (await listarArticulos()).map(({ slug }) => ({ slug }));

export default async function Imagen({ params }: { params: Promise<{ slug: string }> }) {
  const articulo = await buscarArticulo((await params).slug);
  return imagenCompartir(articulo?.titulo ?? "Blog de Uthopiq", articulo?.slug);
}
