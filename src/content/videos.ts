interface Video {
  /** Nombre del archivo sin extensión: public/videos/{archivo}.mp4 y {archivo}.webp (miniatura). */
  archivo: string;
  titulo: string;
}

/** Vídeos verticales (9:16) del carrusel de inicio. Vacío = la sección no sale en producción. */
export const videos: Video[] = [];
