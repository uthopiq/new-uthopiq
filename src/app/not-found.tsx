import type { Metadata } from "next";
import Link from "next/link";
import { BotonAuditoria } from "@/components/ui/Boton";
import { PantallaAviso } from "@/components/ui/PantallaAviso";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NoEncontrada() {
  return (
    <PantallaAviso titulo="Esta página no existe" texto="Puede que el enlace sea antiguo o tenga una errata.">
      <Link href="/" className="boton boton-secundario">
        Volver al inicio
      </Link>
      <BotonAuditoria />
    </PantallaAviso>
  );
}
