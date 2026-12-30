/* Piezas de dibujo que comparten las escenas y las ilustraciones de los ejemplos. */

export const Factura = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0H52L70 18V92H0Z" fill="url(#plata)" />
    <path d="M52 0V18H70Z" fill="#5f6774" />
    <path d="M13 36H56M13 50H56M13 64H38" stroke="#2a3038" strokeWidth="3" />
  </g>
);

/** Marca de "hecho": un círculo de plata con el visto dentro. `x` e `y` son su centro. */
export const Hecho = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="17" fill="url(#plata)" />
    <path d="M-8 0l6 6 10-12" stroke="#07090c" strokeWidth="2.5" fill="none" />
  </g>
);
