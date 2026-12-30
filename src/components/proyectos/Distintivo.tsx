import type { CSSProperties, ReactNode } from "react";
import type { SlugServicio } from "@/content/servicios";

const tarde = (s: number) => ({ "--retraso": `${s}s` }) as CSSProperties;
const linea = { stroke: "#a7aeb9", strokeWidth: 1.5 } as const;
const caja = { ...linea, fill: "#0d1116" } as const;

const Hilo = ({ d, retraso = 0 }: { d: string; retraso?: number }) => (
  <>
    <path d={d} stroke="#3a424d" strokeWidth="1.5" />
    <path d={d} stroke="#fff" strokeWidth="2" className="pulso" style={tarde(retraso)} />
  </>
);

/** Un dibujo por tipo de proyecto, para distinguirlos de un vistazo. En 320 × 140. */
const dibujos: Record<SlugServicio, ReactNode> = {
  automatizaciones: (
    <>
      <Hilo d="M86 70H138" />
      <Hilo d="M182 70C214 70 208 38 240 38" retraso={0.7} />
      <Hilo d="M182 70C214 70 208 102 240 102" retraso={1.1} />
      <path d="M50 52H86V88H50Z" {...caja} />
      <path d="M160 46L184 70 160 94 136 70Z" fill="url(#plata)" />
      <path d="M240 22H272V54H240ZM240 86H272V118H240Z" {...caja} />
    </>
  ),
  "apps-y-software": (
    <>
      <path d="M84 22H236V118H84Z" {...caja} />
      <path d="M84 42H236M122 42V118" {...linea} />
      <path d="M94 56H112M94 70H108M94 84H112" stroke="#5f6774" strokeWidth="4" />
      {[88, 76, 64, 54].map((y, i) => (
        <path key={y} d={`M${138 + i * 22} ${y}h13V106h-13z`} fill={i === 3 ? "url(#plata)" : "#3a424d"} className="fila-luz" style={tarde(i * 0.3)} />
      ))}
    </>
  ),
  webs: (
    <>
      <path d="M78 22H242V118H78Z" {...caja} />
      <path d="M78 40H242" {...linea} />
      <path d="M88 31H94M100 31H106M112 31H118" stroke="#a7aeb9" strokeWidth="4" />
      <path d="M94 58H164M94 70H146" stroke="#5f6774" strokeWidth="5" />
      <path d="M94 88H140V104H94Z" fill="url(#plata)" className="fila-luz" />
      <path d="M130 96l5 22 6-8 10-1z" fill="#fff" />
    </>
  ),
  "asistentes-ia": (
    <>
      <path d="M76 26H176V62H90L76 74Z" fill="url(#plata)" />
      <path d="M138 74H244V120L230 108H138Z" {...caja} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={174 + i * 17} cy="91" r="4" fill="#d0d4dd" className="fila-luz" style={tarde(i * 0.25)} />
      ))}
    </>
  ),
};

export const Distintivo = ({ slug }: { slug: SlugServicio }) => (
  <svg viewBox="0 0 320 140" fill="none" aria-hidden="true" data-en-vista="" className="block h-full w-full">
    <path d="M-10 150L170 -10M150 150L330 -10" stroke="#1c2026" strokeWidth="1.5" />
    {dibujos[slug]}
  </svg>
);
