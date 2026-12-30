import "server-only";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const publico = path.join(/* turbopackIgnore: true */ process.cwd(), "public");

export const enDesarrollo = process.env.NODE_ENV === "development";

/** Comprueba si el cliente ya ha dejado un archivo en public/. */
export const existe = (ruta: string) => existsSync(path.join(publico, ruta));

/** Devuelve la primera ruta que exista, lista para usar en la web. */
export const primeraQueExista = (rutas: string[]) => {
  const ruta = rutas.find(existe);
  return ruta ? `/${ruta}` : undefined;
};

/** Capturas de un proyecto, en orden: public/proyectos/{slug}/1.webp, 2.webp… */
export function capturasDe(slug: string): string[] {
  const carpeta = path.join(publico, "proyectos", slug);
  if (!existsSync(carpeta)) return [];
  return readdirSync(carpeta)
    .filter((archivo) => /\.(webp|avif|png|jpe?g)$/i.test(archivo))
    .sort((a, b) => a.localeCompare(b, "es", { numeric: true }))
    .map((archivo) => `/proyectos/${slug}/${archivo}`);
}
