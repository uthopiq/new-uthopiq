import { ViewTransition, type ReactNode } from "react";

/**
 * Contenedor de cada página. La marca invisible hace que el navegador active la
 * transición al cambiar de página; el barrido en sí está en globals.css.
 */
export function Pagina({ children }: { children: ReactNode }) {
  return (
    <>
      <ViewTransition enter="auto" exit="auto" default="none">
        <span aria-hidden="true" className="fixed top-0 left-0 size-px" />
      </ViewTransition>
      <main id="contenido" tabIndex={-1} className="relative z-10">
        {children}
      </main>
    </>
  );
}
