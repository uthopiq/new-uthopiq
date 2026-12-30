"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IconoWhatsapp } from "@/components/ui/IconosMarca";
import { enlaceWhatsapp } from "@/config/sitio";

const NO_TAPAR = ["button", "summary", "iframe", ".boton", ".campo"].map((s) => `main ${s}`).join();

/** Botón fijo de WhatsApp. Se aparta solo si va a tapar un botón, un campo o el calendario. */
export function WhatsappFlotante() {
  const enlace = useRef<HTMLAnchorElement>(null);
  const [apartado, setApartado] = useState(false);
  const ruta = usePathname();

  useEffect(() => {
    let espera = 0;
    const comprobar = () => {
      espera = 0;
      const caja = enlace.current?.getBoundingClientRect();
      if (!caja) return;
      const tapa = Array.from(document.querySelectorAll(NO_TAPAR)).some((el) => {
        const r = el.getBoundingClientRect();
        return (
          r.width > 0 &&
          r.right > caja.left - 6 &&
          r.left < caja.right + 6 &&
          r.bottom > caja.top - 6 &&
          r.top < caja.bottom + 6
        );
      });
      setApartado(tapa);
    };
    const programar = () => {
      espera ||= window.setTimeout(comprobar, 140);
    };
    programar();
    const cambios = new ResizeObserver(programar);
    cambios.observe(document.body);
    window.addEventListener("scroll", programar, { passive: true });
    window.addEventListener("resize", programar);
    return () => {
      window.clearTimeout(espera);
      cambios.disconnect();
      window.removeEventListener("scroll", programar);
      window.removeEventListener("resize", programar);
    };
  }, [ruta]);

  return (
    <aside aria-label="Contacto rápido">
      <a
        ref={enlace}
        href={enlaceWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp (se abre en otra pestaña)"
        className={`boton boton-principal fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 size-14 rounded-full p-0 transition-opacity duration-200 focus-visible:pointer-events-auto focus-visible:opacity-100 md:right-6 md:bottom-6 ${
          apartado ? "pointer-events-none opacity-0" : ""
        }`}
      >
        <IconoWhatsapp className="size-7" />
      </a>
    </aside>
  );
}
