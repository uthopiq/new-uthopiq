"use client";

import Link from "next/link";
import { BotonAuditoria } from "@/components/ui/Boton";
import { PantallaAviso } from "@/components/ui/PantallaAviso";

export default function PaginaError({ reset }: { error: Error; reset: () => void }) {
  return (
    <PantallaAviso titulo="Algo ha fallado" texto="Es cosa nuestra. Vuelve a intentarlo o escríbenos por WhatsApp.">
      <button type="button" onClick={reset} className="boton boton-secundario">
        Reintentar
      </button>
      <Link href="/" className="boton boton-secundario">
        Volver al inicio
      </Link>
      <BotonAuditoria />
    </PantallaAviso>
  );
}
