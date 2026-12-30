import type { Metadata } from "next";
import { ComoTrabajamos } from "@/components/inicio/ComoTrabajamos";
import { Portada } from "@/components/inicio/Portada";
import { Preguntas } from "@/components/inicio/Preguntas";
import { SeccionVideos } from "@/components/inicio/SeccionVideos";
import { CuentanosTuProblema, Soluciones } from "@/components/inicio/Soluciones";
import { JsonLd } from "@/components/ui/JsonLd";
import { LlamadaFinal } from "@/components/ui/LlamadaFinal";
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
      <Soluciones />
      <CuentanosTuProblema />
      <ComoTrabajamos />
      <SeccionVideos />
      <Preguntas />
      <LlamadaFinal />
    </Pagina>
  );
}
