import { gsap } from "gsap";

/** La hoja del logo, escalada al lienzo de las escenas (520 × 400). */
const HOJA_EN_ESCENA = "M0 396C126 252 286 126 520 2 330 132 199 228 0 396Z";

/**
 * Línea de tiempo de una escena de servicio: la hoja se convierte en la forma
 * principal, se dibujan los hilos y las piezas encajan en su sitio.
 */
export function lineaDeEscena(escena: Element): gsap.core.Timeline {
  const linea = gsap.timeline({ defaults: { ease: "power2.out" } });
  const forma = escena.querySelector<SVGPathElement>("[data-forma]");
  const hilos = escena.querySelectorAll("[data-hilo]");
  const piezas = Array.from(escena.querySelectorAll<SVGElement>("[data-desde]"));

  if (forma) {
    const final = forma.getAttribute("d") ?? "";
    gsap.set(forma, { attr: { d: HOJA_EN_ESCENA }, fill: "#d0d4dd" });
    linea.to(forma, { morphSVG: { shape: final }, duration: 1, ease: "power2.inOut" }, 0);
    linea.to(forma, { fill: "#0d1116", duration: 0.5 }, 0.45);
  }
  if (hilos.length) linea.from(hilos, { drawSVG: "0%", duration: 0.8, stagger: 0.12 }, 0.7);
  piezas.forEach((pieza, i) => {
    const [x = 0, y = 0] = (pieza.dataset.desde ?? "").split(",").map(Number);
    linea.from(pieza, { x, y, autoAlpha: 0, duration: 0.7 }, 0.85 + i * 0.16);
  });
  return linea;
}
