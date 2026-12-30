import type Lenis from "lenis";

/** El scroll suave, si está en marcha. Lo crea y lo retira Movimiento. */
export const scrollSuave: { actual: Lenis | null } = { actual: null };

/** Va al principio de la página al momento y olvida la inercia que quedara. */
export function irArriba() {
  scrollSuave.actual?.reset();
  window.scrollTo({ top: 0, behavior: "instant" });
}
