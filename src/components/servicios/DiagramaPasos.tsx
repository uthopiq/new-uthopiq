/** Qué ocurre, en tres pasos unidos por un hilo de luz. */
export function DiagramaPasos({ pasos }: { pasos: readonly string[] }) {
  return (
    <div data-recorrido="" className="relative">
      <span aria-hidden="true" className="absolute inset-x-0 top-[5px] hidden h-px bg-borde md:block">
        <span data-hilo-horizontal="" className="block h-full w-full origin-left bg-blanco" />
      </span>
      <span aria-hidden="true" className="absolute top-3 bottom-8 left-[5px] w-px bg-borde md:hidden">
        <span data-hilo-vertical="" className="block h-full w-full origin-top bg-blanco" />
      </span>
      <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
        {pasos.map((paso) => (
          <li key={paso} data-paso="" data-encendido="" className="paso pl-10 md:pl-0">
            <span aria-hidden="true" className="paso-nodo max-md:absolute max-md:left-0 max-md:mt-2" />
            <p className="max-w-[17rem] text-lg text-plata md:mt-7">{paso}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
