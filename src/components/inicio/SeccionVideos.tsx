import { TituloSeccion } from "@/components/ui/Cabeza";
import { Pendiente } from "@/components/ui/Pendiente";
import { videos } from "@/content/videos";
import { enDesarrollo, existe, primeraQueExista } from "@/lib/material";
import { CarruselVideos } from "./Videos";

/** Solo aparece si hay vídeos. En desarrollo avisa de que faltan. */
export function SeccionVideos() {
  const listos = videos
    .filter((v) => existe(`videos/${v.archivo}.mp4`))
    .map((v) => ({
      titulo: v.titulo,
      video: `/videos/${v.archivo}.mp4`,
      miniatura: primeraQueExista([`videos/${v.archivo}.webp`, `videos/${v.archivo}.jpg`]),
    }));
  if (!listos.length && !enDesarrollo) return null;
  return (
    <section className="seccion" aria-labelledby="videos">
      <div className="contenedor">
        <TituloSeccion id="videos">Míralo en vídeo</TituloSeccion>
        <div className="mt-8">
          {listos.length ? (
            <CarruselVideos videos={listos} />
          ) : (
            <Pendiente>Vídeos verticales: ver src/content/videos.ts</Pendiente>
          )}
        </div>
      </div>
    </section>
  );
}
