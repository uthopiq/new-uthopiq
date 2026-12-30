"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

interface Enlace {
  nombre: string;
  ruta: string;
}

const paginas: Enlace[] = [
  { nombre: "Proyectos", ruta: "/proyectos" },
  { nombre: "Sobre nosotros", ruta: "/sobre-nosotros" },
  { nombre: "Blog", ruta: "/blog" },
];

interface Propiedades {
  logo: ReactNode;
  servicios: (Enlace & { detalle: string })[];
  whatsapp: ReactNode;
}

export function Cabecera({ logo, servicios, whatsapp }: Propiedades) {
  const ruta = usePathname();
  const dialogo = useRef<HTMLDialogElement>(null);
  const [desplegado, setDesplegado] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [rutaPrevia, setRutaPrevia] = useState(ruta);

  if (ruta !== rutaPrevia) {
    setRutaPrevia(ruta);
    setDesplegado(false);
  }

  const cerrarMenu = () => dialogo.current?.close();
  const abrirMenu = () => {
    dialogo.current?.showModal();
    setMenuAbierto(true);
  };

  useEffect(() => {
    // Si se gira la tableta con el menú abierto, no debe quedarse encima.
    const escritorio = window.matchMedia("(min-width: 64rem)");
    const alCambiar = () => escritorio.matches && dialogo.current?.close();
    escritorio.addEventListener("change", alCambiar);
    return () => escritorio.removeEventListener("change", alCambiar);
  }, []);

  const actual = (destino: string) => (ruta.startsWith(destino) ? "page" : undefined);
  const estiloEnlace =
    "rounded-md px-3 py-2 text-[0.95rem] text-gris transition-colors hover:text-blanco aria-[current=page]:text-blanco";

  return (
    <header
      style={{ viewTransitionName: "cabecera" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-separador bg-fondo/75 backdrop-blur-md"
    >
      <div className="contenedor flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link href="/" aria-label="Uthopiq, ir al inicio" className="shrink-0 py-2">
          {logo}
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          <div
            className="group relative"
            onMouseEnter={() => setDesplegado(true)}
            onMouseLeave={() => setDesplegado(false)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDesplegado(false)}
            onKeyDown={(e) => {
              if (e.key !== "Escape") return;
              setDesplegado(false);
              e.currentTarget.querySelector("button")?.focus();
            }}
          >
            <button
              type="button"
              aria-expanded={desplegado}
              aria-controls="menu-servicios"
              // El ratón ya lo abre al pasar por encima: el clic solo alterna con teclado o dedo.
              onClick={(e) => setDesplegado(e.detail > 0 ? true : !desplegado)}
              className={`${estiloEnlace} flex items-center gap-1.5`}
            >
              Servicios
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.5}
                className={`size-4 transition-transform ${desplegado ? "rotate-180" : ""}`}
              />
            </button>
            <div
              id="menu-servicios"
              className={`absolute top-full left-0 w-80 pt-3 transition-[opacity,visibility] duration-200 ${
                desplegado ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <ul className="tarjeta divide-y divide-separador">
                {servicios.map((s) => (
                  <li key={s.ruta}>
                    <Link
                      href={s.ruta}
                      aria-current={actual(s.ruta)}
                      className="block px-5 py-4 transition-colors hover:bg-luz"
                    >
                      <span className="block font-medium text-plata">{s.nombre}</span>
                      <span className="mt-0.5 block text-sm">{s.detalle}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {paginas.map((p) => (
            <Link key={p.ruta} href={p.ruta} aria-current={actual(p.ruta)} className={estiloEnlace}>
              {p.nombre}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link
            href="/auditoria-gratis"
            data-iman=""
            className="boton boton-principal min-h-11 px-3.5 py-2 text-sm sm:px-5"
          >
            Auditoría gratis
          </Link>
          <button
            type="button"
            onClick={abrirMenu}
            aria-label="Abrir menú"
            aria-expanded={menuAbierto}
            aria-haspopup="dialog"
            className="-mr-2 grid size-11 place-items-center text-plata lg:hidden"
          >
            <Menu aria-hidden="true" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogo}
        aria-label="Menú"
        data-lenis-prevent=""
        onClose={() => setMenuAbierto(false)}
        onClick={(e) => (e.target as Element).closest("a") && cerrarMenu()}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-fondo text-gris open:flex open:flex-col"
      >
        <div className="contenedor flex h-16 shrink-0 items-center justify-between">
          <Link href="/" aria-label="Uthopiq, ir al inicio" className="py-2">
            {logo}
          </Link>
          <button
            type="button"
            onClick={cerrarMenu}
            aria-label="Cerrar menú"
            className="-mr-2 grid size-11 place-items-center text-plata"
          >
            <X aria-hidden="true" strokeWidth={1.5} />
          </button>
        </div>
        <nav aria-label="Menú móvil" className="contenedor flex grow flex-col pt-4 pb-8">
          <p className="text-sm">Servicios</p>
          <ul className="mt-1">
            {servicios.map((s) => (
              <li key={s.ruta} className="border-b border-separador">
                <Link
                  href={s.ruta}
                  aria-current={actual(s.ruta)}
                  className="block py-3.5 font-titular text-[1.05rem] text-plata"
                >
                  {s.nombre}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-5 grid grid-cols-1">
            {paginas.map((p) => (
              <li key={p.ruta}>
                <Link href={p.ruta} aria-current={actual(p.ruta)} className="block py-2.5 text-lg text-plata">
                  {p.nombre}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-8">
            <Link href="/auditoria-gratis" className="boton boton-principal">
              Reserva tu auditoría gratis
            </Link>
            {whatsapp}
          </div>
        </nav>
      </dialog>
    </header>
  );
}
