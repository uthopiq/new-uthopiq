import type { Metadata } from "next";
import { RejillaProyectos } from "@/components/proyectos/RejillaProyectos";
import { TarjetaProyecto } from "@/components/proyectos/TarjetaProyecto";
import { BotonAuditoria } from "@/components/ui/Boton";
import { CabezaPagina } from "@/components/ui/Cabeza";
import { FranjaAuditoria, LlamadaFinal } from "@/components/ui/LlamadaFinal";
import { Pagina } from "@/components/ui/Pagina";
import { proyectos } from "@/content/proyectos";
import { servicios } from "@/content/servicios";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  titulo: "Proyectos de automatización y apps a medida",
  descripcion:
    "Proyectos de Uthopiq: apps de gestión, archivo automático de facturas y paneles a medida para negocios como el tuyo.",
  ruta: "/proyectos",
});

export default function PaginaProyectos() {
  const conProyectos = servicios.filter((s) => proyectos.some((p) => p.servicio === s.slug));
  return (
    <Pagina>
      <CabezaPagina
        titulo="Lo que hemos construido"
        subtitulo="Qué fallaba, qué hicimos y cómo ha quedado."
      >
        <BotonAuditoria className="mt-9" />
      </CabezaPagina>
      <section className="contenedor pb-24" aria-label="Lista de proyectos">
        <RejillaProyectos
          filtros={[
            { valor: "todos", nombre: "Todos" },
            ...conProyectos.map((s) => ({ valor: s.slug, nombre: s.nombre })),
          ]}
          fichas={proyectos.map((p) => ({
            slug: p.slug,
            servicio: p.servicio,
            tarjeta: <TarjetaProyecto proyecto={p} nivel="h2" className="h-full" />,
          }))}
        />
      </section>
      <FranjaAuditoria texto="El siguiente puede ser el tuyo. Cuéntanos qué te quita tiempo." />
      <LlamadaFinal />
    </Pagina>
  );
}
