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
    linea.from(forma, { opacity: 0, duration: 0.2, ease: "none" }, 0);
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

/**
 * De problema a solución: las piezas sueltas vuelan hacia la diagonal del logo,
 * se funden en la hoja y la hoja se convierte en la solución. Después llega el
 * proyecto que lo demuestra. Dura unas 4 unidades de tiempo.
 */
export function lineaDeFicha(ficha: Element): gsap.core.Timeline {
  const linea = gsap.timeline({ defaults: { ease: "power2.out" } });
  const escena = ficha.querySelector("[data-escena]");
  const sueltas = Array.from(ficha.querySelectorAll<SVGGElement>("[data-suelta]"));
  const tramos = ficha.querySelectorAll("[data-tramo]");

  gsap.set(ficha.querySelector("[data-caos]"), { visibility: "visible" });
  sueltas.forEach((pieza, i) => {
    const caja = pieza.getBBox();
    const lado = i % 2 ? 1 : -1;
    const t = (i + 0.5) / sueltas.length;
    gsap.set(pieza, { transformOrigin: "50% 50%" });
    // Flotan un poco antes de recogerse: es el desorden del día a día.
    linea.fromTo(
      pieza,
      { x: lado * 26, y: ((i * 5) % 7) * 7 - 22, rotation: lado * 9 },
      { x: 0, y: 0, rotation: 0, duration: 1, ease: "sine.inOut" },
      0,
    );
    linea.to(
      pieza,
      {
        x: 520 * t - (caja.x + caja.width / 2),
        y: 380 * (1 - t) ** 1.15 + 8 - (caja.y + caja.height / 2),
        rotation: -37,
        scaleX: 0.7,
        scaleY: 0.04,
        duration: 0.65,
        ease: "power2.in",
      },
      1 + i * 0.03,
    );
    linea.to(pieza, { opacity: 0, duration: 0.15, ease: "none" }, 1.62 + i * 0.03);
  });

  linea.to(ficha.querySelector("[data-problema]"), { color: "#8b929e", duration: 0.4 }, 1.6);
  if (tramos[0]) linea.from(tramos[0], { scaleY: 0, duration: 0.7, ease: "none" }, 1.1);
  // Con opacidad y no con visibilidad: los enlaces siguen al alcance del teclado.
  linea.from(ficha.querySelector("[data-solucion]"), { opacity: 0, y: 22, duration: 0.5 }, 1.75);
  if (escena) linea.add(lineaDeEscena(escena).timeScale(1.7), 1.6);
  if (tramos[1]) linea.from(tramos[1], { scaleY: 0, duration: 0.6, ease: "none" }, 2.4);
  linea.from(ficha.querySelector("[data-prueba]"), { opacity: 0, x: -26, duration: 0.55 }, 2.95);
  return linea;
}

/**
 * Ilustración de un ejemplo. El dibujo ya es el resultado final; cada pieza dice
 * en el propio SVG cuándo llega (data-t, en segundos) y cómo:
 *   data-desde="x,y"  aparece desde ese desplazamiento
 *   data-viaja="x,y"  se mueve desde ahí, siempre visible
 *   data-traza        la línea se dibuja
 *   data-crece        crece desde abajo
 */
export function lineaDeEjemplo(dibujo: Element): gsap.core.Timeline {
  const linea = gsap.timeline({ paused: true, defaults: { duration: 0.6, ease: "power3.out" } });
  for (const pieza of dibujo.querySelectorAll<SVGElement>("[data-t]")) {
    const { t, desde, viaja, traza, crece } = pieza.dataset;
    const [x = 0, y = 0] = (viaja ?? desde ?? "").split(",").map(Number);
    const inicio = Number(t);
    if (traza !== undefined) linea.from(pieza, { drawSVG: "0%", ease: "power1.inOut" }, inicio);
    else if (crece !== undefined) linea.from(pieza, { scaleY: 0, transformOrigin: "50% 100%" }, inicio);
    else if (viaja) linea.from(pieza, { x, y, duration: 1.1, ease: "power2.inOut" }, inicio);
    else linea.from(pieza, { x, y, autoAlpha: 0 }, inicio);
  }
  return linea;
}
