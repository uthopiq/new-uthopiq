import Link from "next/link";
import { TarjetaProyecto } from "@/components/proyectos/TarjetaProyecto";
import { TituloSeccion } from "@/components/ui/Cabeza";
import { proyectos } from "@/content/proyectos";

export function ProyectosDestacados() {
  const [primero, ...resto] = proyectos.slice(0, 3);
  if (!primero) return null;
  return (
    <section className="seccion" aria-labelledby="proyectos">
      <div className="contenedor">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <TituloSeccion id="proyectos">Proyectos destacados</TituloSeccion>
          <Link href="/proyectos" className="enlace py-2">
            Ver todos los proyectos
          </Link>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          <div data-entra="" className="lg:row-span-2">
            <TarjetaProyecto proyecto={primero} className="h-full" />
          </div>
          {resto.map((p) => (
            <div key={p.slug} data-entra="">
              <TarjetaProyecto proyecto={p} className="h-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
