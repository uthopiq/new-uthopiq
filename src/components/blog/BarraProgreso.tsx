"use client";

import { useEffect, useRef } from "react";

/** Línea fina bajo la cabecera que indica cuánto queda de artículo. */
export function BarraProgreso() {
  const barra = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let marco = 0;
    const pintar = () => {
      marco = 0;
      const texto = document.getElementById("texto-articulo");
      if (!texto || !barra.current) return;
      const { top, height } = texto.getBoundingClientRect();
      const recorrido = Math.max(1, height - window.innerHeight * 0.6);
      const leido = Math.min(1, Math.max(0, (window.innerHeight * 0.25 - top) / recorrido));
      barra.current.style.transform = `scaleX(${leido})`;
    };
    const pedir = () => {
      marco ||= requestAnimationFrame(pintar);
    };
    pedir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(marco);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, []);

  return (
    <span
      ref={barra}
      aria-hidden="true"
      className="fixed inset-x-0 top-16 z-40 h-0.5 origin-left scale-x-0 bg-plata lg:top-[4.5rem]"
    />
  );
}
