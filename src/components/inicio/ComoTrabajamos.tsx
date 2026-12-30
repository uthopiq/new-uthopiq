import { TituloSeccion } from "@/components/ui/Cabeza";
import { pasosTrabajo } from "@/content/inicio";

/** Los cuatro pasos suben en diagonal, siguiendo la curva de la hoja del logo. */
const alturas = ["lg:mt-60", "lg:mt-36", "lg:mt-16", "lg:mt-0"];

const CURVA = "M6 246C108 216 210 184 313 150S518 98 621 70 826 18 929 6 1120 1 1200 1";

export function ComoTrabajamos() {
  return (
    <section className="seccion" aria-labelledby="como-trabajamos">
      <div className="contenedor">
        <TituloSeccion id="como-trabajamos">Cómo trabajamos</TituloSeccion>
        <div data-recorrido="" className="relative mt-14 lg:mt-4">
          {[false, true].map((encendido) => (
            <svg
              key={String(encendido)}
              aria-hidden="true"
              viewBox="0 0 1200 272"
              preserveAspectRatio="none"
              fill="none"
              className="absolute top-0 left-0 hidden h-[17rem] w-full overflow-visible lg:block"
              {...(encendido && { "data-hilo-pasos": "" })}
            >
              <path d={CURVA} stroke={encendido ? "#fff" : "#2a3038"} strokeWidth="1.5" />
            </svg>
          ))}
          <span aria-hidden="true" className="absolute top-3 bottom-16 left-[5px] w-px bg-borde lg:hidden">
            <span data-hilo-vertical="" className="block h-full w-full origin-top bg-blanco" />
          </span>
          <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-8">
            {pasosTrabajo.map((paso, i) => (
              <li key={paso.titulo} data-paso="" data-encendido="" className={`paso pl-10 lg:pl-0 ${alturas[i]}`}>
                <span aria-hidden="true" className="paso-nodo max-lg:absolute max-lg:left-0 max-lg:mt-1.5" />
                <h3 className="t-bloque lg:mt-8">{paso.titulo}</h3>
                <p className="mt-2 max-w-[16rem]">{paso.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
