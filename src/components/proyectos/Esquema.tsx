import type { CSSProperties, ReactNode } from "react";
import type { Proyecto } from "@/content/proyectos";

/* Esquemas de cómo funciona cada proyecto, en 800 × 500. No son capturas. */

const tarde = (s: number) => ({ "--retraso": `${s}s` }) as CSSProperties;
const caja = { fill: "#0d1116", stroke: "#3a424d", strokeWidth: 1.5 } as const;
const rotulo = { fontSize: 21, fill: "#d0d4dd" } as const;
const detalle = { fontSize: 18, fill: "#a7aeb9" } as const;

const Hilo = ({ d, retraso = 0 }: { d: string; retraso?: number }) => (
  <>
    <path d={d} stroke="#3a424d" strokeWidth="1.5" />
    <path d={d} stroke="#fff" strokeWidth="2.5" className="pulso" style={tarde(retraso)} />
  </>
);

const esquemas: Record<Proyecto["slug"], ReactNode> = {
  "app-gestion-financiera": (
    <>
      <Hilo d="M190 130C260 130 250 190 318 190" />
      <Hilo d="M190 372C260 372 250 306 318 306" retraso={0.9} />
      <g>
        <path d="M66 62H146L178 94V190H66Z" {...caja} />
        <path d="M54 74H50V204H166V190" stroke="#3a424d" strokeWidth="1.5" />
        <path d="M146 62V94H178M86 118H158M86 138H158M86 158H124" stroke="#7b8390" strokeWidth="2" />
        <text x="112" y="238" textAnchor="middle" {...rotulo}>Facturas</text>
      </g>
      <g>
        <path d="M54 352L118 312L182 352V362H54Z" {...caja} />
        <path d="M68 362V408M100 362V408M136 362V408M168 362V408M50 408H186V420H50Z" stroke="#7b8390" strokeWidth="2" />
        <text x="118" y="456" textAnchor="middle" {...rotulo}>Banco</text>
      </g>
      <path d="M318 70H752V430H318Z" fill="url(#grafito)" stroke="url(#plata)" strokeWidth="2" />
      <path d="M318 122H752" stroke="#3a424d" strokeWidth="1.5" />
      <text x="344" y="104" {...rotulo}>Tu dinero, en una app</text>
      {[146, 214, 282, 350].map((y, i) => (
        <g key={y} className="fila-luz" style={tarde(i * 0.35)}>
          <path d={`M344 ${y}H726V${y + 52}H344Z`} fill="#12171b" stroke="#2a3038" strokeWidth="1.5" />
          <path d={`M364 ${y + 20}H${470 + (i % 3) * 24}`} stroke="#d0d4dd" strokeWidth="5" />
          <path d={`M364 ${y + 36}H430`} stroke="#5f6774" strokeWidth="4" />
          <text x="676" y={y + 33} textAnchor="end" {...detalle}>{i === 2 ? "Pendiente" : "Cobrada"}</text>
          {i === 2 ? (
            <circle cx="702" cy={y + 26} r="7" stroke="#a7aeb9" strokeWidth="2" />
          ) : (
            <path d={`M692 ${y + 26}l7 7 12-14`} stroke="#fff" strokeWidth="2.5" />
          )}
        </g>
      ))}
    </>
  ),
  "archivo-automatico-facturas": (
    <>
      <Hilo d="M222 250C330 250 380 122 512 122" />
      <Hilo d="M222 250C330 250 380 250 512 250" retraso={0.8} />
      <Hilo d="M222 250C330 250 380 378 512 378" retraso={1.6} />
      <path d="M52 182H222V318H52Z" fill="url(#grafito)" stroke="url(#plata)" strokeWidth="2" />
      <path d="M52 182L137 256L222 182" stroke="#d0d4dd" strokeWidth="1.5" />
      <text x="137" y="358" textAnchor="middle" {...rotulo}>Tu email</text>
      <g className="fila-luz">
        <path d="M336 172H392L412 192V280H336Z" fill="#161b21" stroke="#d0d4dd" strokeWidth="1.5" transform="rotate(-8 374 226)" />
        <path d="M352 210H394M352 226H394M352 242H374" stroke="#7b8390" strokeWidth="3" transform="rotate(-8 374 226)" />
      </g>
      {[
        { y: 72, nombre: "Proveedores" },
        { y: 200, nombre: "Suministros" },
        { y: 328, nombre: "Clientes" },
      ].map(({ y, nombre }, i) => (
        <g key={nombre} className="fila-luz" style={tarde(0.5 + i * 0.8)}>
          <path d={`M512 ${y}H580L596 ${y + 18}H752V${y + 100}H512Z`} fill="#12171b" stroke="#a7aeb9" strokeWidth="1.5" />
          <text x="536" y={y + 66} {...rotulo}>{nombre}</text>
          <path d={`M712 ${y + 58}l7 7 13-15`} stroke="#fff" strokeWidth="2.5" />
        </g>
      ))}
    </>
  ),
  "panel-de-gestion": (
    <>
      <path d="M60 50H740V450H60Z" fill="url(#grafito)" stroke="url(#plata)" strokeWidth="2" />
      <path d="M60 98H740M190 98V450" stroke="#3a424d" strokeWidth="1.5" />
      <text x="84" y="82" {...rotulo}>Panel</text>
      <path d="M84 134H160M84 166H146M84 198H154M84 230H136" stroke="#5f6774" strokeWidth="5" />
      <g className="fila-luz">
        <path d="M214 122H454V262H214Z" fill="#12171b" stroke="#3a424d" strokeWidth="1.5" />
        <text x="234" y="156" {...rotulo}>Clientes</text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={250 + i * 58} cy="210" r="20" stroke="#a7aeb9" strokeWidth="1.5" />
            <circle cx={250 + i * 58} cy="204" r="6" fill="#d0d4dd" />
          </g>
        ))}
      </g>
      <g className="fila-luz" style={tarde(0.5)}>
        <path d="M476 122H716V262H476Z" fill="#12171b" stroke="#3a424d" strokeWidth="1.5" />
        <text x="496" y="156" {...rotulo}>Proyectos</text>
        <path d="M496 188H696M496 212H696M496 236H696" stroke="#2a3038" strokeWidth="8" />
        <path d="M496 188H660M496 212H590M496 236H630" stroke="#d0d4dd" strokeWidth="8" />
      </g>
      <g className="fila-luz" style={tarde(1)}>
        <path d="M214 286H454V426H214Z" fill="#12171b" stroke="#3a424d" strokeWidth="1.5" />
        <text x="234" y="320" {...rotulo}>Facturas</text>
        <path d="M234 350H350M234 374H330M234 398H362" stroke="#7b8390" strokeWidth="5" />
        <path d="M412 348l6 6 11-12M412 372l6 6 11-12M412 396l6 6 11-12" stroke="#fff" strokeWidth="2" />
      </g>
      <g className="fila-luz" style={tarde(1.5)}>
        <path d="M476 286H716V426H476Z" fill="#12171b" stroke="#3a424d" strokeWidth="1.5" />
        <text x="496" y="320" {...rotulo}>Calendario</text>
        {Array.from({ length: 21 }, (_, i) => (
          <path
            key={i}
            d={`M${498 + (i % 7) * 28} ${340 + Math.floor(i / 7) * 26}h20v18h-20z`}
            fill={[3, 9, 12, 18].includes(i) ? "#d0d4dd" : "#1c2026"}
          />
        ))}
      </g>
    </>
  ),
};

export function Esquema({ proyecto }: { proyecto: Proyecto }) {
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      role="img"
      aria-label={proyecto.esquema}
      data-en-vista=""
      className="block h-full w-full bg-[radial-gradient(80%_90%_at_100%_100%,#12171b,transparent)]"
    >
      <path d="M-20 520L640 -34M300 520L960 -34" stroke="#1c2026" strokeWidth="1.5" />
      {esquemas[proyecto.slug]}
    </svg>
  );
}
