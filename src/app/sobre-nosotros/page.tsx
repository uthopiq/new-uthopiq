import type { Metadata } from "next";
import Image from "next/image";
import { BotonAuditoria } from "@/components/ui/Boton";
import { TituloSeccion } from "@/components/ui/Cabeza";
import { FranjaAuditoria, LlamadaFinal } from "@/components/ui/LlamadaFinal";
import { Pagina } from "@/components/ui/Pagina";
import { Pendiente } from "@/components/ui/Pendiente";
import { nosotros } from "@/content/nosotros";
import { primeraQueExista } from "@/lib/material";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  titulo: "Sobre nosotros: agencia de IA en Alicante",
  descripcion:
    "Somos una agencia de Alicante que crea automatizaciones, apps, webs y asistentes con IA para pymes. Claro, sin tecnicismos.",
  ruta: "/sobre-nosotros",
});

export default function SobreNosotros() {
  const foto = primeraQueExista(["equipo.webp", "equipo.jpg", "equipo.png"]);
  return (
    <Pagina>
      <section data-hoja="interior" className="flex min-h-[78svh] items-center pt-32 pb-16">
        <div className="contenedor">
          <h1 className="t-pagina metal max-w-3xl">{nosotros.quienes}</h1>
          <BotonAuditoria className="mt-10" />
        </div>
      </section>

      {foto ? (
        <div className="contenedor">
          <Image
            src={foto}
            alt="El equipo de Uthopiq"
            width={1600}
            height={900}
            sizes="(min-width: 80rem) 76rem, 100vw"
            className="tarjeta aspect-video w-full object-cover"
          />
        </div>
      ) : (
        <div className="contenedor empty:hidden">
          <Pendiente>Foto del equipo en public/equipo.jpg (1600 × 900)</Pendiente>
        </div>
      )}

      <section className="py-20 md:py-32" aria-label="Cómo somos">
        <div className="contenedor grid gap-14 lg:grid-cols-12">
          <p data-entra="" className="text-2xl leading-relaxed text-plata md:text-3xl md:leading-relaxed lg:col-span-7">
            {nosotros.trato}
          </p>
          <p
            data-entra=""
            className="border-l border-plata pl-7 text-xl leading-relaxed text-plata lg:col-span-4 lg:col-start-9 lg:mt-40"
          >
            {nosotros.garantia}
          </p>
        </div>
      </section>

      <FranjaAuditoria texto="30 minutos para saber qué puedes dejar de hacer a mano." />

      <section className="py-20 md:py-32" aria-labelledby="por-que-pymes">
        <div className="contenedor grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <TituloSeccion id="por-que-pymes">Por qué pymes</TituloSeccion>
          <p className="max-w-2xl text-xl leading-relaxed">{nosotros.porQuePymes}</p>
        </div>
      </section>
      <LlamadaFinal />
    </Pagina>
  );
}
