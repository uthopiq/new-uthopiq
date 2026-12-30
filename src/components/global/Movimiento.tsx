"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { useEffect } from "react";
import { seguirScroll } from "@/lib/animaciones/hoja";
import {
  abrirCierre,
  botonesMagneticos,
  encenderPasos,
  entradas,
  escenasSueltas,
  ilustraciones,
  revelarTitulares,
  solucionesFijadas,
  solucionesSueltas,
} from "@/lib/animaciones/secciones";
import { scrollSuave } from "@/lib/scroll";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin, MorphSVGPlugin);
ScrollTrigger.config({ ignoreMobileResize: true });
// No todas las páginas tienen todas las piezas: que falte una es normal.
gsap.config({ nullTargetWarn: false });

/** Ejecuta los pasos de uno en uno, sin bloquear la página. Devuelve cómo pararlos. */
function porTurnos(contexto: gsap.Context, pasos: (() => void | (() => void))[]) {
  const limpiezas: (() => void)[] = [];
  let turno = 0;
  const siguiente = () => {
    const paso = pasos.shift();
    if (!paso) return;
    contexto.add(() => {
      const limpiar = paso();
      if (limpiar) limpiezas.push(limpiar);
    });
    turno = window.setTimeout(siguiente, 16);
  };
  siguiente();
  return () => {
    window.clearTimeout(turno);
    limpiezas.forEach((limpiar) => limpiar());
  };
}

/** Todas las animaciones ligadas al scroll. Se crean y se limpian en cada página. */
export default function Movimiento({ ruta }: { ruta: string }) {
  // Scroll suave solo con ratón: en el móvil el del sistema ya es el mejor.
  useEffect(() => {
    const medios = gsap.matchMedia();
    medios.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const suave = new Lenis({ lerp: 0.14, anchors: { offset: -90 } });
      const avanzar = (tiempo: number) => suave.raf(tiempo * 1000);
      suave.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(avanzar);
      scrollSuave.actual = suave;
      return () => {
        gsap.ticker.remove(avanzar);
        suave.destroy();
        scrollSuave.actual = null;
      };
    });
    return () => medios.revert();
  }, []);

  useGSAP(
    () => {
      // Al cambiar de página se olvidan la inercia y la posición de la anterior.
      // Tiene que ser reset(): scrollTo() ignora el salto al inicio que hace Next.js.
      scrollSuave.actual?.reset();

      const medios = gsap.matchMedia();
      medios.add("(prefers-reduced-motion: no-preference)", (contexto) =>
        porTurnos(contexto, [
          seguirScroll,
          entradas,
          revelarTitulares,
          encenderPasos,
          abrirCierre,
          escenasSueltas,
          ilustraciones,
        ]),
      );

      const fija = "(min-width: 64rem) and (min-height: 40rem)";
      medios.add(`${fija} and (prefers-reduced-motion: no-preference)`, () =>
        solucionesFijadas((y) =>
          scrollSuave.actual
            ? scrollSuave.actual.scrollTo(y, { duration: 0.9 })
            : window.scrollTo({ top: y, behavior: "smooth" }),
        ),
      );
      medios.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 63.99rem), (prefers-reduced-motion: no-preference) and (max-height: 39.99rem)",
        () => solucionesSueltas(),
      );
      medios.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () =>
        botonesMagneticos(),
      );
    },
    { dependencies: [ruta], revertOnUpdate: true },
  );

  return null;
}
