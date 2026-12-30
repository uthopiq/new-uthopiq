import Image from "next/image";
import { sitio } from "@/config/sitio";
import { existe } from "@/lib/material";

const ARCHIVO = "uthopiq_texto.png";

/** Logotipo. Mientras no exista el PNG, muestra el nombre reservando el mismo espacio. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex aspect-[1155/190] items-center ${className}`}>
      {existe(ARCHIVO) ? (
        <Image
          src={`/${ARCHIVO}`}
          alt={sitio.nombre}
          width={1155}
          height={190}
          sizes="220px"
          loading="eager"
          className="h-full w-full object-contain"
        />
      ) : (
        <svg viewBox="0 0 1155 190" className="h-full w-full" role="img" aria-label={sitio.nombre}>
          <text
            x="0"
            y="146"
            textLength="1150"
            lengthAdjust="spacingAndGlyphs"
            fill="#d0d4dd"
            fontSize="146"
            style={{ fontFamily: "var(--font-titular)" }}
          >
            UTHOPIQ
          </text>
        </svg>
      )}
    </span>
  );
}
