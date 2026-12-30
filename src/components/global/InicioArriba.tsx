"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { irArriba } from "@/lib/scroll";

/**
 * Los enlaces internos abren siempre la página por el principio. Next.js no
 * sube si considera que el inicio ya se ve, y así se quedaba a medias.
 * Los botones atrás y adelante del navegador conservan su posición.
 */
export function InicioArriba() {
  const ruta = usePathname();
  const pendiente = useRef(false);

  useEffect(() => {
    const alPulsar = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const enlace = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (!enlace || enlace.target || enlace.hash || enlace.origin !== location.origin) return;
      if (enlace.pathname === location.pathname) irArriba();
      else pendiente.current = true;
    };
    const alVolver = () => {
      pendiente.current = false;
    };
    document.addEventListener("click", alPulsar, true);
    window.addEventListener("popstate", alVolver);
    return () => {
      document.removeEventListener("click", alPulsar, true);
      window.removeEventListener("popstate", alVolver);
    };
  }, []);

  useLayoutEffect(() => {
    if (!pendiente.current) return;
    pendiente.current = false;
    irArriba();
  }, [ruta]);

  return null;
}
