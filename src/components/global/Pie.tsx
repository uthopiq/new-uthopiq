import Link from "next/link";
import { IconoInstagram, IconoLinkedin } from "@/components/ui/IconosMarca";
import { Logo } from "@/components/ui/Logo";
import { enlaceEmail, enlaceTelefono, enlaceWhatsapp, sitio } from "@/config/sitio";
import { servicios } from "@/content/servicios";

const paginas = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Proyectos", ruta: "/proyectos" },
  { nombre: "Sobre nosotros", ruta: "/sobre-nosotros" },
  { nombre: "Blog", ruta: "/blog" },
  { nombre: "Auditoría gratis", ruta: "/auditoria-gratis" },
];

const legales = [
  { nombre: "Aviso legal", ruta: "/aviso-legal" },
  { nombre: "Privacidad", ruta: "/privacidad" },
  { nombre: "Cookies", ruta: "/cookies" },
];

const enlace = "inline-block py-1.5 transition-colors hover:text-blanco";

export function Pie() {
  return (
    <footer className="relative z-10 border-t border-separador bg-fondo/80">
      <div className="contenedor grid grid-cols-2 gap-x-6 gap-y-12 pt-16 pb-12 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
        <div className="max-sm:col-span-2">
          <Logo className="w-48" />
          <p className="mt-6 max-w-xs">
            Automatizaciones, apps, webs y asistentes con IA para negocios de {sitio.ciudad} y toda{" "}
            {sitio.pais}.
          </p>
          <div className="mt-6 flex gap-2">
            <a
              href={sitio.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Uthopiq (se abre en otra pestaña)"
              className="grid size-11 place-items-center rounded-boton border border-borde text-plata transition-colors hover:border-plata"
            >
              <IconoInstagram className="size-5" />
            </a>
            <a
              href={sitio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Uthopiq (se abre en otra pestaña)"
              className="grid size-11 place-items-center rounded-boton border border-borde text-plata transition-colors hover:border-plata"
            >
              <IconoLinkedin className="size-5" />
            </a>
          </div>
        </div>
        <nav aria-label="Servicios">
          <p className="mb-3 font-medium text-plata">Servicios</p>
          <ul>
            {servicios.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className={enlace}>
                  {s.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Páginas">
          <p className="mb-3 font-medium text-plata">Uthopiq</p>
          <ul>
            {paginas.map((p) => (
              <li key={p.ruta}>
                <Link href={p.ruta} className={enlace}>
                  {p.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-sm:col-span-2">
          <p className="mb-3 font-medium text-plata">Contacto</p>
          <ul>
            <li>
              <a href={enlaceEmail} className={enlace}>
                {sitio.email}
              </a>
            </li>
            <li>
              <a href={enlaceTelefono} className={enlace}>
                {sitio.telefono}
              </a>
            </li>
            <li>
              <a href={enlaceWhatsapp} target="_blank" rel="noopener noreferrer" className={enlace}>
                WhatsApp
                <span className="sr-only"> (se abre en otra pestaña)</span>
              </a>
            </li>
            <li className="py-1.5">
              {sitio.ciudad}, {sitio.region}
            </li>
          </ul>
        </div>
      </div>
      {/* El margen derecho deja sitio al botón flotante de WhatsApp. */}
      <div className="contenedor flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-separador py-7 text-sm">
        <p>
          © {new Date().getFullYear()} {sitio.nombre}
        </p>
        <ul className="flex flex-wrap gap-x-6 pr-16">
          {legales.map((l) => (
            <li key={l.ruta}>
              <Link href={l.ruta} className={enlace}>
                {l.nombre}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
