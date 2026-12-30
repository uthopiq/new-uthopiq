"use client";

import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

export interface VideoListo {
  titulo: string;
  video: string;
  miniatura?: string;
}

/** El foco del teclado pasa del botón de reproducir a los mandos del vídeo. */
const enfocar = (video: HTMLVideoElement | null) => video?.focus();

/** Carrusel de vídeos verticales. Cada vídeo se descarga solo cuando se pulsa. */
export function CarruselVideos({ videos }: { videos: VideoListo[] }) {
  const lista = useRef<HTMLUListElement>(null);
  const [activo, setActivo] = useState<string | null>(null);

  const mover = (sentido: 1 | -1) => {
    const el = lista.current;
    if (!el) return;
    el.scrollBy({ left: sentido * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <>
      <div className="mb-6 flex justify-end gap-2">
        {([-1, 1] as const).map((sentido) => (
          <button
            key={sentido}
            type="button"
            onClick={() => mover(sentido)}
            aria-label={sentido === 1 ? "Ver vídeos siguientes" : "Ver vídeos anteriores"}
            className="grid size-11 place-items-center rounded-boton border border-borde text-plata hover:border-plata"
          >
            {sentido === 1 ? (
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-5" />
            ) : (
              <ArrowLeft aria-hidden="true" strokeWidth={1.5} className="size-5" />
            )}
          </button>
        ))}
      </div>
      <ul
        ref={lista}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:thin]"
      >
        {videos.map((v) => (
          <li key={v.video} className="w-[min(72vw,17rem)] shrink-0 snap-center md:snap-start">
            <div className="tarjeta aspect-[9/16] overflow-hidden">
              {activo === v.video ? (
                <video
                  ref={enfocar}
                  src={v.video}
                  poster={v.miniatura}
                  controls
                  autoPlay
                  playsInline
                  aria-label={v.titulo}
                  className="h-full w-full object-cover"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setActivo(v.video)}
                  aria-label={`Reproducir: ${v.titulo}`}
                  className="relative grid h-full w-full place-items-center bg-luz"
                >
                  {v.miniatura && (
                    <Image src={v.miniatura} alt="" fill sizes="272px" className="object-cover" />
                  )}
                  <span className="relative grid size-14 place-items-center rounded-full bg-plata text-fondo">
                    <Play aria-hidden="true" strokeWidth={1.5} className="size-6" />
                  </span>
                </button>
              )}
            </div>
            <p className="mt-3 text-plata">{v.titulo}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
