"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { TRAZO_HOJA } from "@/lib/hoja";

/** Deja respirar al navegador entre leer un módulo grande y ponerlo en marcha. */
const conPausa = async <T,>(modulo: Promise<T>) => {
  const listo = await modulo;
  await new Promise((seguir) => setTimeout(seguir, 30));
  return listo;
};

const Movimiento = dynamic(() => conPausa(import("./Movimiento")), { ssr: false });
const Lienzo = dynamic(() => conPausa(import("./Lienzo")), { ssr: false });

const reducido = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function hayWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2", {
      failIfMajorPerformanceCaveat: true,
    });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

/** Espera a que la página haya cargado y el navegador esté libre. */
function cuandoEsteLibre(tarea: () => void, espera: number) {
  let cancelado = false;
  let temporizador = 0;
  const alCargar = () => {
    temporizador = window.setTimeout(() => {
      if (cancelado) return;
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(() => !cancelado && tarea(), { timeout: 1500 });
      } else tarea();
    }, espera);
  };
  if (document.readyState === "complete") alCargar();
  else window.addEventListener("load", alCargar, { once: true });
  return () => {
    cancelado = true;
    window.clearTimeout(temporizador);
    window.removeEventListener("load", alCargar);
  };
}

/**
 * La hoja plateada. Primero se pinta en SVG, sin esperar a nada; después llegan
 * las animaciones de scroll y, si el equipo puede, la versión en 3D.
 */
export function Hoja() {
  const ruta = usePathname();
  const plana = useRef<SVGSVGElement>(null);
  const [movimiento, setMovimiento] = useState(false);
  const [lienzo, setLienzo] = useState(false);
  const [lista3D, setLista3D] = useState(false);

  useEffect(() => {
    if (reducido()) return;
    return cuandoEsteLibre(() => setMovimiento(true), 150);
  }, []);

  useEffect(() => {
    if (!movimiento) return;
    const tactil = window.matchMedia("(pointer: coarse)").matches;
    return cuandoEsteLibre(() => hayWebGL() && setLienzo(true), tactil ? 1400 : 300);
  }, [movimiento]);

  // Las secuencias en bucle solo corren mientras se ven.
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => e.target.classList.toggle("en-vista", e.isIntersecting)),
      { threshold: 0.25 },
    );
    document.querySelectorAll("[data-en-vista]").forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, [ruta]);

  return (
    <div aria-hidden="true" className="hoja-capa" data-hoja-capa={ruta === "/" ? "inicio" : "interior"}>
      <svg
        ref={plana}
        viewBox="0 0 1200 500"
        className={`hoja-plana transition-[visibility,filter] duration-500 ${lista3D ? "invisible" : ""}`}
        data-hoja-plana=""
      >
        <g className="hoja-entrada">
          <path d={TRAZO_HOJA} fill="url(#hoja-metal)" />
        </g>
      </svg>
      {lienzo && (
        <Lienzo alEstarLista={() => setLista3D(true)} alFallar={() => { setLista3D(false); setLienzo(false); }} />
      )}
      {movimiento && <Movimiento ruta={ruta} />}
    </div>
  );
}
