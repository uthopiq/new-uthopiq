/** El trazo diagonal del logo: la firma visual de toda la web (lienzo de 1200 × 500). */
export const TRAZO_HOJA = "M0 496C290 316 660 158 1200 2 762 165 460 286 0 496Z";

export interface Pose {
  /** Centro de la hoja, en fracción del ancho y el alto de la ventana (0 = centro). */
  x: number;
  y: number;
  /** Largo en píxeles. */
  largo: number;
  /** Giros en grados. Con giro 0 la hoja conserva la inclinación del logo. */
  giro: number;
  vuelco: number;
  opacidad: number;
}

/** Grados que ya tiene de por sí el trazo del logo. */
const INCLINACION = 22.4;

const OCULTA: Pose = { x: 0, y: 0, largo: 1000, giro: 0, vuelco: 0, opacidad: 0 };

/** Postura actual, compartida por la hoja en SVG y la hoja en 3D. */
export const poseActual: Pose = { ...OCULTA };

let activa = false;
const oyentes = new Set<() => void>();

/** Avisa al lienzo 3D de si la hoja se ve, para que se detenga cuando no. */
export const visibilidadHoja = {
  leer: () => activa,
  suscribir(oyente: () => void) {
    oyentes.add(oyente);
    return () => {
      oyentes.delete(oyente);
    };
  },
  cambiar(valor: boolean) {
    if (valor === activa) return;
    activa = valor;
    oyentes.forEach((oyente) => oyente());
  },
};

const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;
const tramo = (p: number, desde: number, hasta: number) =>
  Math.min(1, Math.max(0, (p - desde) / (hasta - desde)));

/**
 * Dónde debe estar la hoja en cada tipo de sección.
 * Dentro, `p` va de 0 (la sección asoma por abajo) a 1 (termina de salir por arriba).
 */
function poseDeSeccion(seccion: HTMLElement, caja: DOMRect, ancho: number, alto: number): Pose {
  const { hoja: tipo } = seccion.dataset;
  const turnos = Number(seccion.dataset.turnos ?? 1);
  const p = (alto - caja.top) / (alto + caja.height);
  const movil = ancho < 768;

  switch (tipo) {
    case "portada": {
      const sale = tramo(p, 0.54, 0.95);
      return {
        x: mezcla(ancho < 1024 ? 0.12 : 0.17, 0.45, sale),
        y: mezcla(movil ? 0.3 : 0.02, movil ? -0.05 : -0.3, sale),
        largo: movil ? Math.max(ancho * 1.75, 640) : Math.max(ancho * 1.02, 980),
        giro: mezcla(movil ? 16 : 11, 24, sale),
        vuelco: mezcla(0, 55, sale),
        opacidad: 1 - tramo(sale, 0.65, 1),
      };
    }
    case "interior": {
      const sale = tramo(p, 0.62, 0.95);
      return {
        x: mezcla(movil ? 0.42 : 0.3, 0.55, sale),
        y: mezcla(movil ? -0.24 : -0.12, -0.45, sale),
        largo: movil ? Math.max(ancho * 1.49, 544) : Math.max(ancho * 0.867, 833),
        giro: mezcla(14, 26, sale),
        vuelco: mezcla(0, 50, sale),
        opacidad: (movil ? 0.3 : 0.85) * (1 - tramo(sale, 0.4, 1)),
      };
    }
    case "soluciones": {
      // Cruza la pantalla al llegar y, con la sección fijada, en cada cambio de servicio.
      const fijada = ancho >= 1024 && alto >= 640;
      const avance = fijada ? (-caja.top / (caja.height - alto)) * turnos : -caja.top / alto;
      const cambio = fijada ? Math.min(turnos - 1, Math.max(0, Math.round(avance))) : 0;
      const cruza = tramo(avance - cambio, cambio ? -0.1 : -0.55, cambio ? 0.12 : 0.08);
      return {
        x: mezcla(-1.05, 1.05, cruza),
        y: mezcla(0.6, -0.55, cruza),
        largo: Math.max(ancho * 0.9, 560),
        giro: movil ? 30 : 10,
        vuelco: mezcla(-35, 40, cruza),
        opacidad: cruza > 0 && cruza < 1 ? 1 : 0,
      };
    }
    case "cierre": {
      // Se coloca justo sobre la diagonal por la que se abre el plano de plata.
      const falta = 1 - tramo(p, 0.03, 0.23);
      const centro = (caja.top + caja.height / 2) / alto - 0.5;
      return {
        x: -falta * 1.1,
        y: centro + (falta * 1.1 * caja.height) / alto,
        largo: Math.hypot(ancho, caja.height) * 1.02,
        giro: (Math.atan2(caja.height, ancho) * 180) / Math.PI - INCLINACION,
        vuelco: falta * -40,
        opacidad: tramo(p, 0.03, 0.05) * (1 - tramo(p, 0.29, 0.38)),
      };
    }
    default:
      return OCULTA;
  }
}

/** Elige la postura de la sección que manda en este momento del scroll. */
export function poseObjetivo(secciones: HTMLElement[]): Pose {
  const ancho = window.innerWidth;
  const alto = window.innerHeight;
  let elegida = OCULTA;
  for (const seccion of secciones) {
    const caja = seccion.getBoundingClientRect();
    if (caja.top >= alto || caja.bottom <= 0) continue;
    const pose = poseDeSeccion(seccion, caja, ancho, alto);
    if (pose.opacidad > elegida.opacidad) elegida = pose;
  }
  return elegida;
}
