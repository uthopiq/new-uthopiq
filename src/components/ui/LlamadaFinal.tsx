import { BotonAuditoria } from "./Boton";
import { llamadaFinal } from "@/content/inicio";

/** Cierre de cada página comercial: un plano de plata que se abre en diagonal. */
export function LlamadaFinal({ texto = llamadaFinal }: { texto?: string }) {
  return (
    <section data-hoja="cierre" aria-labelledby="llamada-final" className="mt-10">
      <div
        data-cierre=""
        className="apertura plano-plata grid min-h-[78svh] place-items-center py-24"
      >
        <div className="contenedor text-center">
          <h2 id="llamada-final" className="t-seccion mx-auto max-w-4xl text-[#0a0d11]">
            {texto.split(/(?<=\?) /).map((frase) => (
              <span key={frase} className="block text-balance">
                {frase}{" "}
              </span>
            ))}
          </h2>
          <BotonAuditoria variante="oscuro" className="mt-10" />
        </div>
      </div>
    </section>
  );
}

/** Botón de auditoría a mitad de página. */
export function FranjaAuditoria({ texto }: { texto: string }) {
  return (
    <aside className="border-y border-separador bg-carta/70">
      <div className="contenedor flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
        <p className="max-w-xl font-titular text-[1.05rem] leading-relaxed text-plata md:text-xl">{texto}</p>
        <BotonAuditoria className="shrink-0" />
      </div>
    </aside>
  );
}
