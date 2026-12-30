import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Escena } from "@/components/servicios/Escena";
import { TituloSeccion } from "@/components/ui/Cabeza";
import { servicios } from "@/content/servicios";

export function Servicios() {
  return (
    <section id="servicios" aria-labelledby="titulo-servicios" className="servicios-pista py-20 lg:py-0">
      <div className="servicios-fijo">
        <div className="contenedor">
          <div className="flex items-end justify-between gap-8">
            <TituloSeccion id="titulo-servicios">Servicios</TituloSeccion>
          </div>

          <div className="servicios-pila mt-6 lg:mt-10">
            {servicios.map((s) => (
              <article
                key={s.slug}
                data-servicio=""
                className="grid items-center gap-8 border-b border-separador py-12 last:border-0 md:grid-cols-2 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:py-14"
              >
                <div className="max-md:order-2">
                  <h3 className="text-[clamp(1.2rem,0.85rem+1.5vw,2rem)] text-plata">{s.nombre}</h3>
                  <p className="mt-4 max-w-sm text-lg">{s.tarjeta}</p>
                  <Link
                    href={`/servicios/${s.slug}`}
                    className="group mt-6 inline-flex items-center gap-2 py-2 font-medium text-plata hover:text-blanco"
                  >
                    <span>
                      Ver {s.nombre.charAt(0).toLowerCase() + s.nombre.slice(1)}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
                <div className="mx-auto w-full max-w-lg lg:max-w-[min(42rem,78vh)]">
                  <Escena slug={s.slug} />
                </div>
              </article>
            ))}
          </div>

          <div className="servicios-pasos relative mt-10 hidden gap-2 border-t border-separador pt-2">
            <span
              data-progreso=""
              aria-hidden="true"
              className="absolute -top-px left-0 h-px w-full origin-left bg-plata"
            />
            {servicios.map((s) => (
              <button
                key={s.slug}
                type="button"
                data-paso-servicio=""
                className="flex-1 py-3 text-left text-[0.95rem] text-gris transition-colors hover:text-blanco aria-[current=step]:text-blanco"
              >
                {s.nombre}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
