import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { MDXContent } from "mdx/types";
import { cache } from "react";
import { z } from "zod";
import { nombresCategoria } from "@/content/categorias";
import { slugsServicio } from "@/content/servicios";
import { hacerId } from "./texto";

const CARPETA = path.join(/* turbopackIgnore: true */ process.cwd(), "src/content/blog");
const PALABRAS_POR_MINUTO = 200;

/** Datos que debe llevar cada artículo. Si falta alguno, la compilación avisa. */
const esquemaDatos = z.strictObject({
  titulo: z.string().min(10).max(90),
  resumen: z.string().min(50).max(170),
  fecha: z.iso.date(),
  categoria: z.enum(nombresCategoria),
  autor: z.enum(["Alejandro Romero", "Tomás Primo"]),
  servicio: z.enum(slugsServicio),
  /** Foto opcional en public/ que sustituye a la portada dibujada. */
  foto: z.string().startsWith("/").optional(),
});

export type Articulo = z.infer<typeof esquemaDatos> & {
  slug: string;
  minutos: number;
  indice: { id: string; texto: string }[];
};

interface ModuloMdx {
  default: MDXContent;
  datos: unknown;
}

const cargar = (slug: string): Promise<ModuloMdx> => import(`@/content/blog/${slug}.mdx`);

/** Todos los artículos, del más nuevo al más antiguo. */
export const listarArticulos = cache(async (): Promise<Articulo[]> => {
  const archivos = (await readdir(CARPETA)).filter((a) => a.endsWith(".mdx"));
  const articulos = await Promise.all(
    archivos.map(async (archivo) => {
      const slug = archivo.replace(/\.mdx$/, "");
      const [modulo, fuente] = await Promise.all([
        cargar(slug),
        readFile(path.join(CARPETA, archivo), "utf8"),
      ]);
      const datos = esquemaDatos.safeParse(modulo.datos);
      if (!datos.success) {
        throw new Error(`Datos incorrectos en ${archivo}: ${z.prettifyError(datos.error)}`);
      }
      const cuerpo = fuente.slice(fuente.indexOf("};") + 2);
      const palabras = cuerpo.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
      const indice = [...cuerpo.matchAll(/^## (.+)$/gm)].map((m) => {
        const texto = (m[1] ?? "").trim();
        return { id: hacerId(texto), texto };
      });
      return { ...datos.data, slug, minutos: Math.max(1, Math.round(palabras / PALABRAS_POR_MINUTO)), indice };
    }),
  );
  return articulos.sort((a, b) => b.fecha.localeCompare(a.fecha));
});

export async function buscarArticulo(slug: string) {
  return (await listarArticulos()).find((a) => a.slug === slug);
}

export const contenidoDe = async (slug: string) => (await cargar(slug)).default;

/** Tres artículos para seguir leyendo: primero los de la misma categoría. */
export async function relacionados(articulo: Articulo) {
  const otros = (await listarArticulos()).filter((a) => a.slug !== articulo.slug);
  const puntos = (a: Articulo) =>
    (a.categoria === articulo.categoria ? 2 : 0) + (a.servicio === articulo.servicio ? 1 : 0);
  return otros.sort((a, b) => puntos(b) - puntos(a)).slice(0, 3);
}
