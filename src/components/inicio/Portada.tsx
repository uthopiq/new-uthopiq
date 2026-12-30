import { BellRing, CalendarCheck } from "lucide-react";
import type { CSSProperties } from "react";
import { BotonAuditoria, BotonWhatsapp } from "@/components/ui/Boton";
import { MarcoMovil } from "@/components/ui/Marcos";
import { chat, portada } from "@/content/inicio";
import { primeraQueExista } from "@/lib/material";

export function Portada() {
  return (
    <section
      data-hoja="portada"
      className="flex min-h-svh items-center pt-24 pb-16 md:pt-28 lg:pb-12"
    >
      <div className="contenedor grid items-center gap-16 lg:grid-cols-[1.45fr_1fr] lg:gap-10">
        <div>
          <h1 className="t-portada metal-destello max-w-[17ch]">{portada.titulo}</h1>
          <p className="mt-6 max-w-md text-lg text-plata md:mt-8 md:text-xl">{portada.subtitulo}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10">
            <BotonAuditoria />
            <BotonWhatsapp />
          </div>
          <p className="mt-5 text-[0.95rem]">{portada.nota}</p>
        </div>
        <MovilPortada />
      </div>
    </section>
  );
}

/** El móvil de portada: el vídeo si existe (public/videos/portada.mp4) o el chat de ejemplo. */
function MovilPortada() {
  const video = primeraQueExista(["videos/portada.mp4"]);
  const miniatura = primeraQueExista(["videos/portada.webp", "videos/portada.jpg"]);
  return (
    <div className="mx-auto w-full max-w-[19.5rem] lg:mr-6 lg:ml-auto">
      <MarcoMovil className="aspect-[9/16]">
        {video ? (
          <video
            src={video}
            poster={miniatura}
            controls
            playsInline
            preload="none"
            aria-label="Vídeo de presentación de Uthopiq"
            className="h-full w-full object-cover"
          />
        ) : (
          <Chat />
        )}
      </MarcoMovil>
      {!video && <p className="mx-auto mt-4 w-fit rounded bg-fondo/85 px-3 py-1 text-sm">{chat.etiqueta}</p>}
    </div>
  );
}

/** Segundos en los que aparece cada mensaje y cada aviso. Todo sale antes de 6, contando la carga. */
const TIEMPOS = [0.2, 1, 1.9, 2.8];
const TIEMPOS_AVISOS = [3.3, 3.7];
const retraso = (segundos: number) => ({ "--retraso": `${segundos}s` }) as CSSProperties;

function Chat() {
  const iconos = [CalendarCheck, BellRing];
  return (
    <div data-en-vista="" className="flex h-full flex-col text-[0.9rem] leading-snug">
      <div className="flex items-center justify-between border-b border-separador bg-carta px-5 pt-4 pb-3">
        <span className="font-medium text-plata">Asistente</span>
        <span className="text-sm tabular-nums">{chat.hora}</span>
      </div>
      <ol className="flex grow flex-col gap-2.5 p-3.5 pt-5">
        {chat.mensajes.map((m, i) => {
          const asistente = m.de === "asistente";
          return (
            <li key={m.texto} className={`relative max-w-[86%] ${asistente ? "self-start" : "self-end"}`}>
              {asistente && (
                <span
                  aria-hidden="true"
                  style={retraso(TIEMPOS[i]!)}
                  className="chat-puntos absolute top-0 left-0 flex gap-1.5 rounded-lg border border-borde px-3.5 py-3.5"
                >
                  <i className="size-1.5 rounded-full bg-plata" />
                  <i className="size-1.5 rounded-full bg-plata" />
                  <i className="size-1.5 rounded-full bg-plata" />
                </span>
              )}
              <p
                style={retraso(TIEMPOS[i]!)}
                className={`chat-mensaje rounded-lg px-3.5 py-2.5 ${
                  asistente
                    ? "rounded-bl-none border border-borde bg-luz text-plata"
                    : "rounded-br-none bg-plata text-fondo"
                }`}
              >
                <span className="sr-only">{asistente ? "Asistente: " : "Cliente: "}</span>
                {m.texto}
              </p>
            </li>
          );
        })}
        {chat.avisos.map((aviso, i) => {
          const Icono = iconos[i]!;
          return (
            <li
              key={aviso}
              style={retraso(TIEMPOS_AVISOS[i]!)}
              className={`chat-mensaje flex items-center gap-2.5 border-separador text-[0.82rem] text-gris ${i === 0 ? "mt-auto border-t pt-3.5" : "pb-1"}`}
            >
              <Icono aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0 text-plata" />
              {aviso}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
