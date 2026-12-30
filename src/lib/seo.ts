import type { Metadata } from "next";
import type { Miga } from "@/components/ui/Migas";
import { sitio } from "@/config/sitio";

export const urlAbsoluta = (ruta: string) => new URL(ruta, sitio.url).toString();

/** Título, descripción, dirección canónica y datos para compartir de una página. */
export function metadatos({
  titulo,
  descripcion,
  ruta,
  articulo,
}: {
  titulo: string;
  descripcion: string;
  ruta: string;
  articulo?: { fecha: string; autor: string };
}): Metadata {
  const imagen = articulo ? `${ruta}/opengraph-image` : "/opengraph-image";
  return {
    // Los títulos largos van sin « | Uthopiq» para que Google no los corte.
    title: titulo.length > 55 ? { absolute: titulo } : titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      title: titulo,
      description: descripcion,
      url: ruta,
      siteName: sitio.nombre,
      locale: "es_ES",
      images: [{ url: imagen, width: 1200, height: 630, alt: titulo }],
      ...(articulo
        ? { type: "article", publishedTime: articulo.fecha, authors: [articulo.autor] }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: [imagen] },
  };
}

const idNegocio = `${sitio.url}/#negocio`;

export const datosNegocio = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": idNegocio,
  name: sitio.nombre,
  description: sitio.descripcion,
  url: sitio.url,
  image: urlAbsoluta("/opengraph-image"),
  email: sitio.email,
  telephone: sitio.telefono,
  address: {
    "@type": "PostalAddress",
    addressLocality: sitio.ciudad,
    addressRegion: sitio.region,
    addressCountry: "ES",
  },
  areaServed: { "@type": "Country", name: sitio.pais },
  sameAs: [sitio.instagram, sitio.linkedin],
};

export const datosServicio = (s: { nombre: string; queEs: string; slug: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.nombre,
  description: s.queEs,
  url: urlAbsoluta(`/servicios/${s.slug}`),
  areaServed: { "@type": "Country", name: sitio.pais },
  provider: { "@type": "ProfessionalService", "@id": idNegocio, name: sitio.nombre, url: sitio.url },
});

export const datosMigas = (migas: Miga[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: migas.map((miga, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: miga.nombre,
    item: urlAbsoluta(miga.ruta),
  })),
});
