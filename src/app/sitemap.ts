import type { MetadataRoute } from "next";
import { datosLegales } from "@/config/sitio";
import { categorias } from "@/content/categorias";
import { proyectos } from "@/content/proyectos";
import { servicios } from "@/content/servicios";
import { listarArticulos } from "@/lib/blog";
import { urlAbsoluta } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articulos = await listarArticulos();
  const paginas = [
    "/",
    "/auditoria-gratis",
    ...servicios.map((s) => `/servicios/${s.slug}`),
    "/proyectos",
    ...proyectos.map((p) => `/proyectos/${p.slug}`),
    "/sobre-nosotros",
  ];
  const ultimo = articulos[0]?.fecha;
  return [
    ...paginas.map((ruta) => ({ url: urlAbsoluta(ruta) })),
    { url: urlAbsoluta("/blog"), lastModified: ultimo },
    ...categorias.map((c) => ({
      url: urlAbsoluta(`/blog/categoria/${c.slug}`),
      lastModified: articulos.find((a) => a.categoria === c.nombre)?.fecha,
    })),
    ...articulos.map((a) => ({ url: urlAbsoluta(`/blog/${a.slug}`), lastModified: a.fecha })),
    ...["/aviso-legal", "/privacidad", "/cookies"].map((ruta) => ({
      url: urlAbsoluta(ruta),
      lastModified: datosLegales.revision,
    })),
  ];
}
