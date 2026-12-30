import type { Metadata } from "next";
import { UltimosArticulos } from "@/components/blog/UltimosArticulos";
import { ComoTrabajamos } from "@/components/inicio/ComoTrabajamos";
import { Portada } from "@/components/inicio/Portada";
import { Preguntas } from "@/components/inicio/Preguntas";
import { Problemas } from "@/components/inicio/Problemas";
import { ProyectosDestacados } from "@/components/inicio/ProyectosDestacados";
import { SeccionVideos } from "@/components/inicio/SeccionVideos";
import { Servicios } from "@/components/inicio/Servicios";
import { JsonLd } from "@/components/ui/JsonLd";
import { FranjaAuditoria, LlamadaFinal } from "@/components/ui/LlamadaFinal";
import { Pagina } from "@/components/ui/Pagina";
import { sitio } from "@/config/sitio";
import { datosNegocio, metadatos } from "@/lib/seo";

const titulo = `${sitio.nombre} | Automatización para empresas y agencia de IA en Alicante`;

export const metadata: Metadata = {
  ...metadatos({ titulo, descripcion: sitio.descripcion, ruta: "/" }),
  title: { absolute: titulo },
};

export default function Inicio() {
  return (
    <Pagina>
      <JsonLd datos={datosNegocio} />
      <Portada />
      <Problemas />
      <Servicios />
      <ProyectosDestacados />
      <FranjaAuditoria texto="Cuéntanos qué te quita tiempo y te decimos qué se puede automatizar." />
      <ComoTrabajamos />
      <SeccionVideos />
      <Preguntas />
      <UltimosArticulos />
      <LlamadaFinal />
    </Pagina>
  );
}
