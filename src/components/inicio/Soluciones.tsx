import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Escena } from "@/components/servicios/Escena";
import { IconoServicio } from "@/components/servicios/IconoServicio";
import { BotonAuditoria } from "@/components/ui/Boton";
import { TituloSeccion } from "@/components/ui/Cabeza";
import { soluciones } from "@/content/inicio";
import { proyectos } from "@/content/proyectos";
import { servicios, type Servicio } from "@/content/servicios";

/** Un punto del recorrido problema → solución → proyecto, unido al siguiente por un hilo. */
function Punto({ rotulo, ultimo = false, children }: { rotulo: string; ultimo?: boolean; children: ReactNode }) {
  return (
    <>
      {!ultimo && (
        <span aria-hidden="true" className="absolute top-3 -bottom-10 left-[5px] w-px bg-borde lg:-bottom-[3.8vh]">
          <span data-tramo="" className="block h-full w-full origin-top bg-blanco" />
        </span>
      )}
      <span aria-hidden="true" className="absolute top-1.5 left-0 size-[11px] rotate-45 bg-blanco" />
      <p className="text-sm">{rotulo}</p>
      {children}
    </>
  );
}

/**
 * La prueba de que ya lo hemos resuelto. Si el servicio aún no tiene un proyecto
 * de un cliente en proyectos.ts, enseña un ejemplo, sin hacerlo pasar por real.
 */
function Prueba({ servicio }: { servicio: Servicio }) {
  const proyecto = proyectos.find((p) => p.servicio === servicio.slug && !p.demo);
  const [ejemplo] = servicio.ejemplos;
  const datos = proyecto
    ? { rotulo: "Ya lo hemos hecho", ruta: `/proyectos/${proyecto.slug}`, titulo: proyecto.titulo, pie: `Proyecto real · ${proyecto.cliente}` }
    : { rotulo: "Míralo funcionando", ruta: `/servicios/${servicio.slug}#ejemplos`, titulo: ejemplo?.titulo ?? servicio.nombre, pie: "Ejemplo animado" };
  return (
    <Punto rotulo={datos.rotulo} ultimo>
      <div className="tarjeta tarjeta-viva group mt-3 flex max-w-md items-center gap-4 p-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-boton border border-borde text-plata">
          <IconoServicio slug={servicio.slug} />
        </span>
        <div className="grow">
          <Link
            href={datos.ruta}
            className="font-medium text-plata after:absolute after:inset-0 after:z-[1] after:rounded-[inherit] hover:text-blanco"
          >
            {datos.titulo}
          </Link>
          <p className="text-sm">{datos.pie}</p>
        </div>
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-5 shrink-0 text-plata transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </Punto>
  );
}

export function Soluciones() {
  return (
    <section
      id="servicios"
      data-hoja="soluciones"
      data-turnos={servicios.length}
      aria-labelledby="titulo-servicios"
      className="soluciones-pista overflow-x-clip py-20"
    >
      <div className="soluciones-fijo">
        <div className="contenedor">
          <TituloSeccion id="titulo-servicios">{soluciones.titulo}</TituloSeccion>

          <div className="soluciones-pila mt-4">
            {servicios.map((s) => (
              <article
                key={s.slug}
                data-servicio=""
                className="grid gap-y-10 border-b border-separador py-14 last:border-0 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_auto_1fr] lg:gap-x-16 lg:gap-y-[3.8vh]"
              >
                <div className="relative pl-9">
                  <Punto rotulo="El problema">
                    <h3
                      data-problema=""
                      className="mt-2 text-[clamp(1.2rem,0.85rem+1.3vw,1.9rem)] text-plata"
                    >
                      {s.problema}
                    </h3>
                  </Punto>
                </div>

                <div className="relative pl-9 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-center lg:pl-0">
                  <span aria-hidden="true" className="absolute top-0 -bottom-10 left-[5px] w-px bg-borde lg:hidden" />
                  <div className="mx-auto w-full max-w-lg lg:max-w-[min(38rem,68vh)]">
                    <Escena slug={s.slug} />
                  </div>
                </div>

                <div data-solucion="" className="relative pl-9">
                  <Punto rotulo="La solución">
                    <p className="mt-2 max-w-md text-lg text-plata lg:text-xl">{s.solucion}</p>
                    <Link href={`/servicios/${s.slug}`} className="enlace mt-2 inline-block py-1.5">
                      Ver {s.nombre.charAt(0).toLowerCase() + s.nombre.slice(1)}
                    </Link>
                  </Punto>
                </div>

                <div data-prueba="" className="relative pl-9">
                  <Prueba servicio={s} />
                </div>
              </article>
            ))}
          </div>

          <div className="soluciones-pasos mt-8 hidden gap-3">
            {servicios.map((s) => (
              <button
                key={s.slug}
                type="button"
                data-paso-servicio=""
                className="relative flex flex-1 items-center gap-2.5 border-t border-borde py-3 text-left text-[0.95rem] text-gris transition-colors hover:text-blanco aria-[current=step]:text-blanco"
              >
                <span
                  data-progreso=""
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-px w-full origin-left bg-blanco"
                />
                <IconoServicio slug={s.slug} className="size-[1.15rem]" />
                {s.nombre}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Justo después de las soluciones: que nos cuente su problema o vea más proyectos. */
export function CuentanosTuProblema() {
  return (
    <section aria-labelledby="cuentanos" className="border-y border-separador bg-carta/70">
      <div className="contenedor flex flex-col gap-8 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div>
          <TituloSeccion id="cuentanos">{soluciones.cierre}</TituloSeccion>
          <p className="mt-4 max-w-lg text-lg">{soluciones.cierreTexto}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <BotonAuditoria />
          <Link href="/proyectos" data-iman="" className="boton boton-secundario">
            Ver más proyectos
          </Link>
        </div>
      </div>
    </section>
  );
}
