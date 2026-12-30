"use client";

import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

interface Propiedades {
  filtros: { valor: string; nombre: string }[];
  fichas: { slug: string; servicio: string; tarjeta: ReactNode }[];
}

export function RejillaProyectos({ filtros, fichas }: Propiedades) {
  const rejilla = useRef<HTMLUListElement>(null);
  const [filtro, setFiltro] = useState("todos");
  const visibles = fichas.filter((f) => filtro === "todos" || f.servicio === filtro);
  // Con un número impar, la primera ficha ocupa toda la fila para no dejar un hueco.
  const ancha = visibles.length % 2 ? visibles[0]?.slug : undefined;

  async function filtrar(valor: string) {
    if (valor === filtro) return;
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducido) return setFiltro(valor);
    // Flip solo se descarga cuando alguien usa el filtro.
    const [{ gsap }, { Flip }] = await Promise.all([import("gsap"), import("gsap/Flip")]);
    gsap.registerPlugin(Flip);
    const elementos = Array.from(rejilla.current?.children ?? []);
    const antes = Flip.getState(elementos);
    flushSync(() => setFiltro(valor));
    Flip.from(antes, {
      duration: 0.6,
      ease: "power3.inOut",
      absolute: true,
      onEnter: (entran) =>
        gsap.fromTo(entran, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.45, delay: 0.15 }),
      onLeave: (salen) => gsap.to(salen, { opacity: 0, scale: 0.94, duration: 0.25 }),
      onComplete: () => gsap.set(elementos, { clearProps: "all" }),
    });
  }

  return (
    <>
      <div role="group" aria-label="Filtrar por servicio" className="flex flex-wrap gap-2">
        {filtros.map((f) => (
          <button
            key={f.valor}
            type="button"
            aria-pressed={filtro === f.valor}
            onClick={() => filtrar(f.valor)}
            className="min-h-11 rounded-boton border border-borde px-4 text-[0.95rem] transition-colors hover:border-plata hover:text-blanco aria-pressed:border-plata aria-pressed:bg-plata aria-pressed:text-fondo"
          >
            {f.nombre}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {visibles.length === 1 ? "1 proyecto" : `${visibles.length} proyectos`}
      </p>
      <ul ref={rejilla} className="relative mt-10 grid gap-6 lg:grid-cols-2">
        {fichas.map((f) => (
          <li
            key={f.slug}
            hidden={!visibles.includes(f)}
            className={`@container ${f.slug === ancha ? "lg:col-span-2" : ""}`}
          >
            {f.tarjeta}
          </li>
        ))}
      </ul>
    </>
  );
}
