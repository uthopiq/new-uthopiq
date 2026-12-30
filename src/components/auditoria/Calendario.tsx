"use client";

import { ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { sitio } from "@/config/sitio";

const CAL = "https://cal.com";

interface Propiedades {
  nombre?: string;
  notas?: string;
}

/** Calendario de Cal.com. Solo se monta, y por tanto solo se carga, al llegar a este paso. */
export function Calendario({ nombre, notas }: Propiedades) {
  const marco = useRef<HTMLIFrameElement>(null);
  const [alto, setAlto] = useState(760);
  const [cargado, setCargado] = useState(false);

  const datos = new URLSearchParams({ layout: "month_view", theme: "dark" });
  if (nombre) datos.set("name", nombre);
  if (notas) datos.set("notes", notas);
  const enlace = `${CAL}/${sitio.cal}?${datos}`;
  datos.set("embed", "true");
  const incrustado = `${CAL}/${sitio.cal}?${datos}`;

  // Cal.com avisa de su altura para que no salga una segunda barra de scroll.
  useEffect(() => {
    const alRecibir = (e: MessageEvent) => {
      if (e.origin !== CAL || e.source !== marco.current?.contentWindow) return;
      const mensaje = e.data as { type?: unknown; data?: { iframeHeight?: unknown } } | null;
      if (mensaje?.type !== "__dimensionChanged") return;
      const altura = Number(mensaje.data?.iframeHeight);
      if (altura > 200 && altura < 4000) setAlto(Math.max(altura, 560));
    };
    window.addEventListener("message", alRecibir);
    return () => window.removeEventListener("message", alRecibir);
  }, []);

  return (
    <div>
      <div className="tarjeta relative overflow-hidden bg-[#0f0f0f]">
        {!cargado && (
          <p className="absolute inset-x-0 top-24 text-center" role="status">
            Cargando el calendario…
          </p>
        )}
        <iframe
          ref={marco}
          src={incrustado}
          title="Calendario para reservar tu auditoría gratis"
          onLoad={() => setCargado(true)}
          allow="payment 'none'"
          className="relative block w-full"
          style={{ height: alto, colorScheme: "dark" }}
        />
      </div>
      <p className="mt-5">
        ¿No carga el calendario?{" "}
        <a href={enlace} target="_blank" rel="noopener noreferrer" className="enlace inline-flex items-center gap-1.5">
          Ábrelo en otra pestaña
          <ExternalLink aria-hidden="true" strokeWidth={1.5} className="size-4" />
        </a>
      </p>
    </div>
  );
}
