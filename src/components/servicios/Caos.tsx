import type { ReactNode } from "react";
import type { SlugServicio } from "@/content/servicios";
import { Factura } from "./piezas";

/*
 * El problema antes de resolverlo: piezas sueltas en el mismo lienzo que la
 * escena (520 × 400). Solo se ven con la animación, que las recoge en la hoja.
 */

const caja = { fill: "#0f1318", stroke: "#3a424d", strokeWidth: 1.5 } as const;

const Hoja = ({ marca }: { marca: number }) => (
  <>
    <path d="M0 0H124V92H0Z" {...caja} />
    <path d="M0 23H124M0 46H124M0 69H124M41 0V92M83 0V92" stroke="#3a424d" strokeWidth="1.5" />
    <path d={`M${marca % 2 ? 42 : 84} ${marca * 23 + 1}h40v21h-40z`} fill="#a7aeb9" />
  </>
);

const Mensaje = ({ ancho, children }: { ancho: number; children: string }) => (
  <>
    <path d={`M0 0H${ancho}V50H18L0 66Z`} fill="#161b21" stroke="#5f6774" strokeWidth="1.5" />
    <text x="18" y="32" fontSize="19" fill="#d0d4dd">{children}</text>
    <circle cx={ancho} cy="0" r="8" fill="#fff" />
  </>
);

/** Cada pieza: dónde está, cuánto gira y qué es. */
const piezas: Record<SlugServicio, [x: number, y: number, giro: number, dibujo: ReactNode][]> = {
  automatizaciones: [
    [40, 60, -16, <Factura key="a" x={0} y={0} />],
    [150, 20, 12, <Factura key="b" x={0} y={0} />],
    [285, 70, -7, <Factura key="c" x={0} y={0} />],
    [410, 30, 21, <Factura key="d" x={0} y={0} />],
    [90, 215, 9, <Factura key="e" x={0} y={0} />],
    [215, 190, -24, <Factura key="f" x={0} y={0} />],
    [330, 245, 14, <Factura key="g" x={0} y={0} />],
    [430, 190, -11, <Factura key="h" x={0} y={0} />],
  ],
  "apps-y-software": [
    [20, 40, -9, <Hoja key="a" marca={1} />],
    [195, 15, 6, <Hoja key="b" marca={2} />],
    [365, 60, -5, <Hoja key="c" marca={3} />],
    [60, 185, 11, <Hoja key="d" marca={2} />],
    [230, 165, -13, <Hoja key="e" marca={0} />],
    [375, 225, 8, <Hoja key="f" marca={1} />],
    [165, 290, 4, <Hoja key="g" marca={3} />],
  ],
  webs: [
    [40, 30, -4, <path key="a" d="M0 0H400V44H0ZM20 22H30M42 22H52M64 22H74" {...caja} />],
    [60, 105, 7, <path key="b" d="M0 0H170V110H0ZM0 110L60 50 95 80 125 45 170 95" {...caja} />],
    [270, 110, -8, <path key="c" d="M0 0H190V26H0ZM0 44H150V58H0ZM0 72H170V86H0Z" {...caja} />],
    [90, 255, -5, <path key="d" d="M0 0H140V46H0Z" {...caja} />],
    [
      275,
      235,
      5,
      <g key="e">
        <path d="M0 0H216V88H0Z" fill="#161b21" stroke="#5f6774" strokeWidth="1.5" />
        <text x="22" y="38" fontSize="19" fill="#d0d4dd">Bandeja vacía</text>
        <text x="22" y="66" fontSize="17" fill="#a7aeb9">0 mensajes nuevos</text>
      </g>,
    ],
  ],
  "asistentes-ia": [
    [30, 30, -5, <Mensaje key="a" ancho={210}>¿Tenéis hueco hoy?</Mensaje>],
    [290, 70, 6, <Mensaje key="b" ancho={170}>¿Qué horario?</Mensaje>],
    [70, 145, 4, <Mensaje key="c" ancho={190}>Hola, ¿hay alguien?</Mensaje>],
    [300, 185, -7, <Mensaje key="d" ancho={180}>¿Cuánto cuesta?</Mensaje>],
    [40, 265, -3, <Mensaje key="e" ancho={150}>¿Hola?</Mensaje>],
    [245, 300, 5, <Mensaje key="f" ancho={232}>Déjalo, ya he reservado</Mensaje>],
  ],
};

export const Caos = ({ slug }: { slug: SlugServicio }) => (
  <g data-caos="" visibility="hidden">
    {piezas[slug].map(([x, y, giro, dibujo], i) => (
      <g key={i} data-suelta="">
        <g transform={`translate(${x} ${y}) rotate(${giro})`}>{dibujo}</g>
      </g>
    ))}
  </g>
);
