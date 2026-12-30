import Link from "next/link";

export interface Miga {
  nombre: string;
  ruta: string;
}

export function Migas({ migas }: { migas: Miga[] }) {
  return (
    <nav aria-label="Migas de pan" className="mb-8 text-sm">
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {migas.map((miga, i) => (
          <li key={miga.ruta} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden="true" className="h-3 w-px rotate-[40deg] bg-gris" />}
            {i < migas.length - 1 ? (
              <Link href={miga.ruta} className="py-1 hover:text-blanco">
                {miga.nombre}
              </Link>
            ) : (
              <span aria-current="page" className="text-plata">
                {miga.nombre}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
