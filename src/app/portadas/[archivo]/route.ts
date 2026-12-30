import sharp from "sharp";
import { listarArticulos } from "@/lib/blog";
import { dibujarPortada } from "@/lib/portadas";

export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = async () =>
  (await listarArticulos()).map(({ slug }) => ({ archivo: `${slug}.webp` }));

/** Se entregan ya dibujadas: pintar tantos degradados SVG le cuesta mucho a un móvil. */
export async function GET(_: Request, { params }: RouteContext<"/portadas/[archivo]">) {
  const { archivo } = await params;
  const dibujo = await sharp(Buffer.from(dibujarPortada(archivo.replace(/\.webp$/, ""))))
    .resize(1600, 900)
    .webp({ quality: 86, smartSubsample: true })
    .toBuffer();
  return new Response(new Uint8Array(dibujo), { headers: { "Content-Type": "image/webp" } });
}
