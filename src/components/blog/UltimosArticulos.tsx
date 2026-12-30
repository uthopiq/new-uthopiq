import Link from "next/link";
import { TituloSeccion } from "@/components/ui/Cabeza";
import { listarArticulos } from "@/lib/blog";
import { FilaArticulo } from "./Articulos";

export async function UltimosArticulos() {
  const articulos = (await listarArticulos()).slice(0, 3);
  return (
    <section className="seccion" aria-labelledby="ultimos">
      <div className="contenedor">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <TituloSeccion id="ultimos">Del blog</TituloSeccion>
          <Link href="/blog" className="enlace py-2">
            Ver todos los artículos
          </Link>
        </div>
        <div className="mt-10 border-b border-separador">
          {articulos.map((a) => (
            <FilaArticulo key={a.slug} articulo={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
