import { TituloSeccion } from "@/components/ui/Cabeza";
import { videos } from "@/content/videos";
import { existe, primeraQueExista } from "@/lib/material";
import { CarruselVideos } from "./Videos";

/** Solo aparece si hay vídeos. */
export function SeccionVideos() {
  const listos = videos
    .filter((v) => existe(`videos/${v.archivo}.mp4`))
    .map((v) => ({
      titulo: v.titulo,
      video: `/videos/${v.archivo}.mp4`,
      miniatura: primeraQueExista([`videos/${v.archivo}.webp`, `videos/${v.archivo}.jpg`]),
    }));
  if (!listos.length) return null;
  return (
    <section className="seccion" aria-labelledby="videos">
      <div className="contenedor">
        <TituloSeccion id="videos">Míralo en vídeo</TituloSeccion>
        <div className="mt-8">
          <CarruselVideos videos={listos} />
        </div>
      </div>
    </section>
  );
}
