import type { Metadata } from "next";
import { Reserva } from "@/components/auditoria/Reserva";
import { BotonWhatsapp } from "@/components/ui/Boton";
import { Pagina } from "@/components/ui/Pagina";
import { auditoria } from "@/content/auditoria";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  titulo: "Auditoría gratis de 30 minutos",
  descripcion:
    "Reserva 30 minutos gratis y sin compromiso. Te decimos qué puedes automatizar en tu negocio, cuánto tiempo ahorrarías y un precio orientativo.",
  ruta: "/auditoria-gratis",
});

export default function PaginaAuditoria() {
  return (
    <Pagina>
      <section className="contenedor pt-28 pb-20 md:pt-36">
        <h1 className="t-pagina metal max-w-4xl">{auditoria.titular}</h1>
        <p className="mt-5 text-lg text-plata">{auditoria.subtitulo}</p>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1.7fr_1fr] lg:gap-16 has-[iframe]:lg:grid-cols-1">
          <Reserva />
          <div className="self-start lg:sticky lg:top-32">
            <h2 className="t-bloque">Lo que te llevas</h2>
            <ul className="mt-6 border-t border-separador">
              {auditoria.teLlevas.map((punto) => (
                <li key={punto.titulo} className="border-b border-separador py-5">
                  <p className="font-medium text-plata">{punto.titulo}</p>
                  <p className="mt-1">{punto.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start gap-6 border-t border-separador pt-12 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="t-bloque">¿Prefieres no rellenar nada?</h2>
          <BotonWhatsapp>Prefiero escribir por WhatsApp</BotonWhatsapp>
        </div>
      </section>
    </Pagina>
  );
}
