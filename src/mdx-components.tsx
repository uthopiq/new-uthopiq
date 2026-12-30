import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ReactNode } from "react";
import { BotonAuditoria } from "@/components/ui/Boton";
import { hacerId } from "@/lib/texto";

/** Caja con las ideas clave, al final de cada artículo. */
function Resumen({ children }: { children: ReactNode }) {
  return (
    <section aria-label="Resumen práctico" className="tarjeta !mt-14 border-l-2 border-l-plata p-6 md:p-8">
      <p className="mb-4 font-titular text-[1.05rem] text-plata">Resumen práctico</p>
      {children}
    </section>
  );
}

/** Botón de auditoría en medio del artículo. */
function Auditoria({ children }: { children: ReactNode }) {
  return (
    <aside className="!my-12 flex flex-col items-start gap-5 border-y border-separador py-8">
      <div className="text-lg text-plata">{children}</div>
      <BotonAuditoria />
    </aside>
  );
}

const componentes: MDXComponents = {
  h2: ({ children }) => (
    <h2 id={typeof children === "string" ? hacerId(children) : undefined}>{children}</h2>
  ),
  a: ({ href = "", children }) => <Link href={href}>{children}</Link>,
  Resumen,
  Auditoria,
};

export const useMDXComponents = (): MDXComponents => componentes;
