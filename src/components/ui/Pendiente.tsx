import { enDesarrollo } from "@/lib/material";

/** Aviso de dato que falta. Solo existe en desarrollo: en producción no se pinta nada. */
export function Pendiente({ children }: { children: string }) {
  if (!enDesarrollo) return null;
  return (
    <span className="inline-block border border-dashed border-gris px-2 py-0.5 text-sm text-plata">
      [PENDIENTE] {children}
    </span>
  );
}
