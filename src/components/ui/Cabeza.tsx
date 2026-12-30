import type { ReactNode } from "react";

/** Título de sección. Se revela por líneas cuando entra en pantalla. */
export function TituloSeccion({
  children,
  id,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <h2 id={id} data-revelar="" className={`t-seccion metal ${className}`}>
      {children}
    </h2>
  );
}

/** Cabecera común de las páginas interiores. */
export function CabezaPagina({
  titulo,
  subtitulo,
  children,
  antes,
}: {
  titulo: string;
  subtitulo?: string;
  children?: ReactNode;
  antes?: ReactNode;
}) {
  return (
    <section data-hoja="interior" className="pt-32 pb-16 md:pt-44 md:pb-24">
      <div className="contenedor">
        {antes}
        <h1 className="t-pagina metal max-w-4xl">{titulo}</h1>
        {subtitulo && <p className="mt-6 max-w-xl text-lg">{subtitulo}</p>}
        {children}
      </div>
    </section>
  );
}
