import Image from "next/image";
import type { Articulo } from "@/lib/blog";

/** Portada dibujada por código o, si el artículo lleva foto, la foto. Es decorativa. */
export function PortadaArticulo({ articulo, principal = false }: { articulo: Articulo; principal?: boolean }) {
  return (
    <Image
      src={articulo.foto ?? `/portadas/${articulo.slug}.webp`}
      alt=""
      width={1600}
      height={900}
      sizes={principal ? "(min-width: 80rem) 76rem, 100vw" : "(min-width: 64rem) 40vw, 100vw"}
      preload={principal}
      className="aspect-video w-full object-cover"
    />
  );
}
