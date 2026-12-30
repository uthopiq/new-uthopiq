import { IconoLinkedin, IconoWhatsapp, IconoX } from "@/components/ui/IconosMarca";

export function Compartir({ titulo, url }: { titulo: string; url: string }) {
  const t = encodeURIComponent(titulo);
  const u = encodeURIComponent(url);
  const redes = [
    { nombre: "WhatsApp", Icono: IconoWhatsapp, enlace: `https://wa.me/?text=${encodeURIComponent(`${titulo} ${url}`)}` },
    { nombre: "LinkedIn", Icono: IconoLinkedin, enlace: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { nombre: "X", Icono: IconoX, enlace: `https://x.com/intent/tweet?text=${t}&url=${u}` },
  ];
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm">Compartir</span>
      {redes.map(({ nombre, Icono, enlace }) => (
        <a
          key={nombre}
          href={enlace}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Compartir en ${nombre} (se abre en otra pestaña)`}
          className="grid size-11 place-items-center rounded-boton border border-borde text-plata transition-colors hover:border-plata hover:text-blanco"
        >
          <Icono className="size-5" />
        </a>
      ))}
    </div>
  );
}
