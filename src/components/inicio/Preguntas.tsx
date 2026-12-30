import { Plus } from "lucide-react";
import { TituloSeccion } from "@/components/ui/Cabeza";
import { preguntas } from "@/content/inicio";

export function Preguntas() {
  return (
    <section className="seccion" aria-labelledby="preguntas">
      <div className="contenedor grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <TituloSeccion id="preguntas" className="self-start lg:sticky lg:top-32">
          Preguntas frecuentes
        </TituloSeccion>
        <div className="border-t border-separador">
          {preguntas.map((p) => (
            <details key={p.pregunta} name="preguntas" className="pregunta border-b border-separador">
              <summary className="flex items-center justify-between gap-6 py-5 text-lg font-medium text-plata hover:text-blanco">
                {p.pregunta}
                <Plus aria-hidden="true" strokeWidth={1.5} className="signo size-5 shrink-0" />
              </summary>
              <p className="max-w-xl pb-6">{p.respuesta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
