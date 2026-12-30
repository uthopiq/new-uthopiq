import Link from "next/link";
import type { ReactNode } from "react";
import { enlaceWhatsapp } from "@/config/sitio";
import { IconoWhatsapp } from "./IconosMarca";

type Variante = "principal" | "secundario" | "oscuro";

export function BotonAuditoria({
  variante = "principal",
  children = "Reserva tu auditoría gratis",
  className = "",
}: {
  variante?: Variante;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Link href="/auditoria-gratis" data-iman="" className={`boton boton-${variante} ${className}`}>
      {children}
    </Link>
  );
}

export function BotonWhatsapp({
  children = "Escríbenos por WhatsApp",
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={enlaceWhatsapp}
      target="_blank"
      rel="noopener noreferrer"
      data-iman=""
      className={`boton boton-secundario ${className}`}
    >
      <IconoWhatsapp className="size-5 shrink-0" />
      {children}
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  );
}
