import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { lineaDeEscena } from "./escena";

const todos = <T extends Element = HTMLElement>(selector: string, dentro: ParentNode = document) =>
  Array.from(dentro.querySelectorAll<T>(selector));

/** Titulares que aparecen línea a línea. El lector de pantalla lee el texto completo. */
export function revelarTitulares() {
  for (const titular of todos("[data-revelar]")) {
    if (titular.getBoundingClientRect().top < window.innerHeight) continue;
    let terminado = false;
    SplitText.create(titular, {
      type: "lines",
      mask: "lines",
      linesClass: "metal-linea",
      autoSplit: true,
      onSplit(division) {
        if (terminado) return;
        // El degradado pasa del titular a cada línea mientras dura la animación.
        titular.classList.remove("metal");
        return gsap.from(division.lines, {
          yPercent: 115,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: titular, start: "top 88%", once: true },
          onComplete() {
            terminado = true;
            division.revert();
            titular.classList.add("metal");
          },
        });
      },
      onRevert: () => titular.classList.add("metal"),
    });
  }
}

/** Bloques que suben un poco al entrar. Se usa con moderación. */
export function entradas() {
  const bloques = todos("[data-entra]").filter(
    (b) => b.getBoundingClientRect().top > window.innerHeight,
  );
  if (!bloques.length) return;
  gsap.set(bloques, { autoAlpha: 0, y: 26 });
  ScrollTrigger.batch(bloques, {
    start: "top 92%",
    once: true,
    onEnter: (grupo) =>
      gsap.to(grupo, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.09 }),
  });
}

/** Problemas: las piezas sueltas se ordenan cuando la hoja las cruza. */
export function ordenarProblemas() {
  const seccion = document.querySelector<HTMLElement>("[data-problemas]");
  if (!seccion) return;
  const columnas = todos("[data-columna]", seccion);
  const ancho = window.innerWidth;
  const linea = gsap.timeline({
    scrollTrigger: { trigger: seccion, start: "top 68%", end: "top 2%", scrub: 0.5 },
  });
  columnas.forEach((columna, c) => {
    todos("[data-pieza]", columna).forEach((pieza, i) => {
      // Dispersión fija: siempre la misma, para que parezca colocada y no aleatoria.
      const lado = (i + c) % 2 ? 1 : -1;
      linea.from(
        pieza,
        {
          x: lado * ancho * (0.1 + ((i * 7 + c * 3) % 5) * 0.045),
          y: ((i * 5 + c * 4) % 7) * 34 - 90,
          rotation: lado * (18 + ((i * 11 + c * 5) % 4) * 13),
          duration: 0.5,
          ease: "power2.inOut",
        },
        0.05 + c * 0.14 + i * 0.03,
      );
    });
    linea.from(todos("[data-texto]", columna), { opacity: 0.6, duration: 0.3 }, 0.35 + c * 0.14);
  });
}

/** Servicios en escritorio: una escena fijada que avanza con el scroll. */
export function serviciosFijados(irA: (y: number) => void) {
  const pista = document.querySelector<HTMLElement>(".servicios-pista");
  if (!pista) return;
  const fichas = todos("[data-servicio]", pista);
  const botones = todos<HTMLButtonElement>("[data-paso-servicio]", pista);
  const barra = pista.querySelector("[data-progreso]");
  const TURNO = 3.4;

  const marcar = (indice: number) =>
    botones.forEach((b, i) =>
      i === indice ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"),
    );

  const linea = gsap.timeline({
    scrollTrigger: {
      trigger: pista,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.4,
      onUpdate: (st) =>
        marcar(Math.min(fichas.length - 1, Math.floor(st.progress * fichas.length))),
    },
  });
  fichas.forEach((ficha, i) => {
    const inicio = i * TURNO;
    const escena = ficha.querySelector("[data-escena]");
    if (i > 0) linea.fromTo(ficha, { opacity: 0 }, { opacity: 1, duration: 0.18 }, inicio);
    linea.set(ficha, { pointerEvents: "auto" }, inicio + 0.15);
    if (escena) linea.add(lineaDeEscena(escena), inicio + (i ? 0.1 : 0));
    if (i < fichas.length - 1) {
      linea.to(ficha, { opacity: 0, duration: 0.18 }, inicio + TURNO - 0.16);
      linea.set(ficha, { pointerEvents: "none" }, inicio + TURNO - 0.15);
    }
  });
  linea.to({}, { duration: 0.01 }, fichas.length * TURNO);
  if (barra) linea.from(barra, { scaleX: 0, ease: "none", duration: fichas.length * TURNO }, 0);
  marcar(0);

  const irAlPaso = (i: number) => {
    const { top, height } = pista.getBoundingClientRect();
    const recorrido = height - window.innerHeight;
    irA(window.scrollY + top + recorrido * ((i + 0.72) / fichas.length));
  };
  const limpiezas = [
    ...botones.map((boton, i) => {
      const alPulsar = () => irAlPaso(i);
      boton.addEventListener("click", alPulsar);
      return () => boton.removeEventListener("click", alPulsar);
    }),
    // Con el teclado, el servicio que recibe el foco se trae a la vista.
    ...fichas.map((ficha, i) => {
      const alEnfocar = (e: FocusEvent) => {
        if ((e.target as Element).matches(":focus-visible")) irAlPaso(i);
      };
      ficha.addEventListener("focusin", alEnfocar);
      return () => ficha.removeEventListener("focusin", alEnfocar);
    }),
  ];
  return () => limpiezas.forEach((limpiar) => limpiar());
}

/** Escenas sueltas (servicios en móvil y cabecera de cada servicio): se montan al verse. */
export function escenasSueltas(selector: string) {
  for (const escena of todos<SVGElement>(selector)) {
    // Se monta poco antes de verse, para no hacer todo el trabajo al cargar.
    let linea: gsap.core.Timeline | undefined;
    const montar = () => (linea ??= lineaDeEscena(escena).pause(0));
    ScrollTrigger.create({ trigger: escena, start: "top 170%", once: true, onEnter: montar });
    ScrollTrigger.create({ trigger: escena, start: "top 78%", once: true, onEnter: () => montar().play() });
  }
}

/** Hilo de luz que se dibuja de un paso al siguiente y los va encendiendo. */
export function encenderPasos() {
  for (const recorrido of todos("[data-recorrido]")) {
    const pasos = todos("[data-paso]", recorrido);
    const encender = (progreso: number) =>
      pasos.forEach((paso, i) =>
        paso.toggleAttribute("data-encendido", progreso >= (i / pasos.length) * 0.94 + 0.02),
      );
    encender(0);
    const linea = gsap.timeline({
      defaults: { ease: "none", duration: 1 },
      scrollTrigger: {
        trigger: recorrido,
        start: "top 72%",
        end: "bottom 58%",
        scrub: 0.4,
        onUpdate: (st) => encender(st.progress),
      },
    });
    linea.fromTo(
      todos("[data-hilo-pasos]", recorrido),
      { clipPath: "inset(-20% 100% -20% 0%)" },
      { clipPath: "inset(-20% 0% -20% 0%)" },
      0,
    );
    linea.from(todos("[data-hilo-vertical]", recorrido), { scaleY: 0 }, 0);
    linea.from(todos("[data-hilo-horizontal]", recorrido), { scaleX: 0 }, 0);
  }
  return () => todos("[data-paso]").forEach((paso) => paso.setAttribute("data-encendido", ""));
}

/** Llamada final: la hoja abre la pantalla en diagonal y descubre el plano de plata. */
export function abrirCierre() {
  for (const cierre of todos("[data-cierre]")) {
    gsap.fromTo(
      cierre,
      { "--abre": "0%" },
      {
        "--abre": "100%",
        ease: "power1.inOut",
        scrollTrigger: { trigger: cierre, start: "top 58%", end: "clamp(top 4%)", scrub: 0.4 },
      },
    );
  }
}

/** Ligera atracción de los botones hacia el ratón. */
export function botonesMagneticos() {
  let actual: HTMLElement | null = null;
  const soltar = () => {
    if (actual) gsap.to(actual, { x: 0, y: 0, duration: 0.6, ease: "power3.out", overwrite: true });
    actual = null;
  };
  const mover = (e: PointerEvent) => {
    const boton = (e.target as Element).closest?.<HTMLElement>("[data-iman]") ?? null;
    if (boton !== actual) soltar();
    if (!boton) return;
    actual = boton;
    const r = boton.getBoundingClientRect();
    gsap.to(boton, {
      x: (e.clientX - r.left - r.width / 2) * 0.14,
      y: (e.clientY - r.top - r.height / 2) * 0.22,
      duration: 0.35,
      ease: "power2.out",
      overwrite: true,
    });
  };
  document.addEventListener("pointermove", mover, { passive: true });
  document.documentElement.addEventListener("pointerleave", soltar);
  return () => {
    document.removeEventListener("pointermove", mover);
    document.documentElement.removeEventListener("pointerleave", soltar);
  };
}
