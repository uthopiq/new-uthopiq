import Link from "next/link";
import { CabezaPagina } from "@/components/ui/Cabeza";
import { LlamadaFinal } from "@/components/ui/LlamadaFinal";
import { Pagina } from "@/components/ui/Pagina";
import { categorias } from "@/content/categorias";
import type { Articulo } from "@/lib/blog";
import { TarjetaArticulo } from "./Articulos";

/** Listado del blog, completo o de una categoría. */
export function ListaBlog({
  titulo,
  subtitulo,
  articulos,
  activa,
}: {
  titulo: string;
  subtitulo: string;
  articulos: Articulo[];
  activa?: string;
}) {
  const filtros = [
    { nombre: "Todos", ruta: "/blog", actual: !activa },
    ...categorias.map((c) => ({
      nombre: c.nombre,
      ruta: `/blog/categoria/${c.slug}`,
      actual: c.slug === activa,
    })),
  ];
  return (
    <Pagina>
      <CabezaPagina titulo={titulo} subtitulo={subtitulo}>
        <nav aria-label="Categorías del blog" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {filtros.map((f) => (
              <li key={f.ruta}>
                <Link
                  href={f.ruta}
                  scroll={false}
                  aria-current={f.actual ? "page" : undefined}
                  className="flex min-h-11 items-center rounded-boton border border-borde px-4 text-[0.95rem] transition-colors hover:border-plata hover:text-blanco aria-[current=page]:border-plata aria-[current=page]:bg-plata aria-[current=page]:text-fondo"
                >
                  {f.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </CabezaPagina>
      <section className="contenedor pb-24" aria-label="Artículos">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articulos.map((a, i) => (
            <li key={a.slug} className={i === 0 ? "md:col-span-2 lg:col-span-3" : ""}>
              <TarjetaArticulo articulo={a} destacado={i === 0} nivel="h2" />
            </li>
          ))}
        </ul>
      </section>
      <LlamadaFinal />
    </Pagina>
  );
}
