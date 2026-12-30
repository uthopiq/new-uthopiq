import { portada } from "@/content/inicio";
import { imagenCompartir, tamanoCompartir } from "@/lib/compartir";

export const alt = "Uthopiq: automatizaciones, apps, webs y asistentes con IA";
export const size = tamanoCompartir;
export const contentType = "image/png";

export default function Imagen() {
  return imagenCompartir(portada.titulo);
}
