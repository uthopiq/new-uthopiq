import type { ReactNode } from "react";

const metal =
  "bg-[linear-gradient(140deg,#6d7480_0%,#1f242b_22%,#0d1014_50%,#2b313a_78%,#9aa1ad_100%)]";

/** Marco de móvil metálico, dibujado con CSS. */
export function MarcoMovil({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[2.4rem] p-[3px] ${metal} ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[2.25rem] border-[5px] border-[#050608] bg-[#07090c]">
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(130deg,rgb(255_255_255/0.07)_0%,transparent_26%)]"
        />
      </div>
    </div>
  );
}

/** Marco de navegador metálico para capturas de escritorio. */
export function MarcoNavegador({ children }: { children: ReactNode }) {
  return (
    <div className={`rounded-carta p-px ${metal}`}>
      <div className="overflow-hidden rounded-[9px] bg-[#07090c]">
        <div aria-hidden="true" className="flex h-8 items-center gap-1.5 border-b border-separador px-4">
          <span className="size-2 rounded-full bg-borde" />
          <span className="size-2 rounded-full bg-borde" />
          <span className="size-2 rounded-full bg-borde" />
        </div>
        {children}
      </div>
    </div>
  );
}
