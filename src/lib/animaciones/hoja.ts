import { gsap } from "gsap";
import { poseActual, poseObjetivo, visibilidadHoja } from "@/lib/hoja";

/** Mueve la hoja por la página siguiendo el scroll. Devuelve la función de limpieza. */
export function seguirScroll(): () => void {
  const capa = document.querySelector<HTMLElement>(".hoja-capa");
  const plana = document.querySelector<SVGSVGElement>("[data-hoja-plana]");
  const secciones = Array.from(document.querySelectorAll<HTMLElement>("[data-hoja]"));
  if (!capa || !plana) return () => {};

  capa.style.position = "fixed";
  let base = plana.clientWidth;
  Object.assign(poseActual, poseObjetivo(secciones));

  const paso = (_tiempo: number, delta: number) => {
    const meta = poseObjetivo(secciones);
    // Si no se ve, salta a su sitio; si se ve, se acerca con inercia.
    const k = poseActual.opacidad < 0.02 ? 1 : 1 - Math.exp(-delta / 110);
    poseActual.x += (meta.x - poseActual.x) * k;
    poseActual.y += (meta.y - poseActual.y) * k;
    poseActual.largo += (meta.largo - poseActual.largo) * k;
    poseActual.giro += (meta.giro - poseActual.giro) * k;
    poseActual.vuelco += (meta.vuelco - poseActual.vuelco) * k;
    poseActual.opacidad += (meta.opacidad - poseActual.opacidad) * k;
    visibilidadHoja.cambiar(poseActual.opacidad > 0.01);

    if (plana.classList.contains("invisible")) return;
    const escala = poseActual.largo / base;
    const x = poseActual.x * window.innerWidth;
    const y = poseActual.y * window.innerHeight;
    const aplasta = Math.cos((poseActual.vuelco * Math.PI) / 180);
    plana.style.opacity = poseActual.opacidad.toFixed(3);
    plana.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(-poseActual.giro).toFixed(2)}deg) scale(${escala.toFixed(4)}, ${(escala * aplasta).toFixed(4)})`;
  };
  const medir = () => {
    base = plana.clientWidth;
  };

  gsap.ticker.add(paso);
  window.addEventListener("resize", medir);
  return () => {
    gsap.ticker.remove(paso);
    window.removeEventListener("resize", medir);
    visibilidadHoja.cambiar(false);
    capa.style.position = "";
    plana.style.opacity = "";
    plana.style.transform = "";
  };
}
