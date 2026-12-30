import type { ReactNode } from "react";
import type { SlugServicio } from "@/content/servicios";

/*
 * Una escena por servicio, dibujada en 520 × 400. Aquí está el resultado final;
 * la animación parte de la hoja del logo y llega hasta este dibujo:
 *   data-forma  la pieza en la que se convierte la hoja
 *   data-hilo   líneas que se dibujan
 *   data-desde  piezas que entran desde ese desplazamiento (x,y)
 */

const texto = { fontSize: 19, fill: "#d0d4dd" } as const;
const tenue = { fontSize: 17, fill: "#a7aeb9" } as const;

const Factura = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0H52L70 18V92H0Z" fill="url(#plata)" />
    <path d="M52 0V18H70Z" fill="#5f6774" />
    <path d="M13 36H56M13 50H56M13 64H38" stroke="#2a3038" strokeWidth="3" />
  </g>
);

/** Marca de "hecho": un círculo de plata con el visto dentro. `x` e `y` son su centro. */
const Hecho = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="17" fill="url(#plata)" />
    <path d="M-8 0l6 6 10-12" stroke="#07090c" strokeWidth="2.5" />
  </g>
);

const escenas: Record<SlugServicio, ReactNode> = {
  automatizaciones: (
    <>
      <path data-hilo="" d="M150 112C250 112 232 40 330 52S420 110 410 160" stroke="#d0d4dd" strokeWidth="1.5" fill="none" />
      <g data-desde="-60,0">
        <path d="M24 66H150V158H24Z" fill="url(#grafito)" stroke="#a7aeb9" strokeWidth="1.5" />
        <path d="M24 66H150L87 118Z" fill="#2a3038" stroke="#d0d4dd" strokeWidth="1.5" />
      </g>
      <g data-desde="-230,-40"><Factura x={258} y={148} /></g>
      <g data-desde="-270,-52"><Factura x={328} y={136} /></g>
      <g data-desde="-310,-40"><Factura x={398} y={148} /></g>
      <path data-forma="" d="M222 214H330L352 238H496V368H222Z" fill="#0d1116" stroke="url(#plata)" strokeWidth="2" />
      <g data-desde="0,14">
        <text x="246" y="284" {...texto}>Facturas 2026</text>
        <text x="246" y="314" {...tenue}>Guardadas solas</text>
        <Hecho x={462} y={304} />
      </g>
      <text x="24" y="190" {...tenue}>Tu email</text>
    </>
  ),
  "apps-y-software": (
    <>
      <path data-forma="" d="M30 40H490V364H30Z" fill="#0d1116" stroke="url(#plata)" strokeWidth="2" />
      <g data-desde="0,-20">
        <path d="M30 92H490" stroke="#2a3038" strokeWidth="1.5" />
        <text x="54" y="73" {...texto}>Facturas</text>
        <text x="466" y="73" textAnchor="end" {...texto}>Banco</text>
      </g>
      {[116, 196, 276].map((y, i) => (
        <g key={y}>
          <g data-desde="-220,0">
            <path d={`M54 ${y}H216V${y + 58}H54Z`} fill="#161b21" stroke="#2a3038" strokeWidth="1.5" />
            <path d={`M72 ${y + 22}H${i === 1 ? 150 : 170}M72 ${y + 38}H128`} stroke="#7b8390" strokeWidth="4" />
          </g>
          <g data-desde="220,0">
            <path d={`M304 ${y}H466V${y + 58}H304Z`} fill="#161b21" stroke="#2a3038" strokeWidth="1.5" />
            <path d={`M322 ${y + 22}H${i === 2 ? 400 : 430}M322 ${y + 38}H372`} stroke="#7b8390" strokeWidth="4" />
          </g>
          <path data-hilo="" d={`M216 ${y + 29}H304`} stroke="#d0d4dd" strokeWidth="1.5" />
          <g data-desde="0,0">
            <Hecho x={260} y={y + 29} />
          </g>
        </g>
      ))}
    </>
  ),
  webs: (
    <>
      <path data-forma="" d="M20 30H440V330H20Z" fill="#0d1116" stroke="url(#plata)" strokeWidth="2" />
      <g data-desde="0,-16">
        <path d="M20 66H440" stroke="#2a3038" strokeWidth="1.5" />
        <path d="M40 48H50M60 48H70M80 48H90" stroke="#5f6774" strokeWidth="6" />
        <path d="M130 48H330" stroke="#1c2026" strokeWidth="14" />
      </g>
      <g data-desde="-80,0">
        <path d="M48 112H226M48 140H190" stroke="#d0d4dd" strokeWidth="13" />
        <path d="M48 176H214M48 194H176" stroke="#5f6774" strokeWidth="5" />
      </g>
      <g data-desde="0,50">
        <path d="M48 222H182V266H48Z" fill="url(#plata)" />
        <text x="115" y="251" textAnchor="middle" fontSize="19" fontWeight="600" fill="#07090c">Reservar</text>
      </g>
      <g data-desde="90,0">
        <path d="M258 96H412V270H258Z" fill="url(#grafito)" stroke="#3a424d" strokeWidth="1.5" />
        <path d="M258 270L318 196L350 230L378 200L412 238V270Z" fill="url(#plata)" opacity=".55" />
        <circle cx="296" cy="138" r="14" fill="none" stroke="#a7aeb9" strokeWidth="1.5" />
      </g>
      <path data-hilo="" d="M182 244C230 244 214 318 258 318" stroke="#d0d4dd" strokeWidth="1.5" fill="none" />
      <g data-desde="60,30">
        <path d="M258 290H504V372H258Z" fill="#12171b" stroke="#d0d4dd" strokeWidth="1.5" />
        <Hecho x={288} y={331} />
        <text x="318" y="326" {...texto}>Nueva reserva</text>
        <text x="318" y="351" {...tenue}>Hoy, 18:30</text>
      </g>
    </>
  ),
  "asistentes-ia": (
    <>
      <g data-desde="-60,0">
        <path d="M20 28H274V88H42L20 108Z" fill="url(#plata)" />
        <text x="42" y="65" fontSize="19" fill="#07090c">¿Abrís el sábado?</text>
      </g>
      <path data-forma="" d="M118 128H500V248L474 226H118Z" fill="#0d1116" stroke="url(#plata)" strokeWidth="2" />
      <g data-desde="0,12">
        <text x="142" y="169" {...texto}>Sí, de 10 a 14 h.</text>
        <text x="142" y="198" {...texto}>¿Te reservo a las 11:00?</text>
      </g>
      <path data-hilo="" d="M200 226V262C200 290 220 312 252 312" stroke="#d0d4dd" strokeWidth="1.5" fill="none" />
      <g data-desde="60,20">
        <path d="M252 270H500V376H252Z" fill="#12171b" stroke="#d0d4dd" strokeWidth="1.5" />
        <path d="M252 270H500V304H252Z" fill="url(#plata)" />
        <path d="M290 260V280M462 260V280" stroke="#d0d4dd" strokeWidth="4" />
        <text x="274" y="334" {...texto}>Sáb, 11:00</text>
        <text x="274" y="359" {...tenue}>Cita reservada</text>
        <Hecho x={468} y={340} />
      </g>
      <g data-desde="-30,20">
        <text x="20" y="318" {...tenue}>Atendido a las</text>
        <text x="20" y="352" fontSize="30" fill="#d0d4dd" style={{ fontFamily: "var(--font-titular)" }}>23:14</text>
      </g>
    </>
  ),
};

export function Escena({ slug, suelta = false }: { slug: SlugServicio; suelta?: boolean }) {
  return (
    <svg
      viewBox="0 0 520 400"
      fill="none"
      aria-hidden="true"
      className="h-auto w-full overflow-visible"
      {...(suelta ? { "data-escena-suelta": "" } : { "data-escena": "" })}
    >
      {escenas[slug]}
    </svg>
  );
}
