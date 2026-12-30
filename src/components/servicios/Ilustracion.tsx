import type { ReactNode } from "react";
import type { IdEjemplo } from "@/content/servicios";
import { Hecho } from "./piezas";

/*
 * Una ilustración por ejemplo, en 560 × 400. Aquí está el resultado final; los
 * atributos data-t y compañía se explican en lineaDeEjemplo() (animaciones/escena.ts).
 */

const texto = { fontSize: 20, fill: "#d0d4dd" } as const;
const tenue = { fontSize: 18, fill: "#a7aeb9" } as const;
const oscuro = { fontSize: 20, fill: "#07090c" } as const;
const caja = { fill: "#12171b", stroke: "#3a424d", strokeWidth: 1.5 } as const;
const viva = { fill: "#12171b", stroke: "#d0d4dd", strokeWidth: 1.5 } as const;
const hilo = { stroke: "#d0d4dd", strokeWidth: 1.5, fill: "none" } as const;

/** Fila con un concepto a la izquierda y un importe a la derecha. */
const Apunte = ({ x, y, nombre, importe, margen = 16, resalta = false }: { x: number; y: number; nombre: string; importe: string; margen?: number; resalta?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0H206V52H0Z" {...(resalta ? viva : caja)} />
    <text x={margen} y="33" {...tenue}>{nombre}</text>
    <text x="190" y="33" textAnchor="end" {...texto}>{importe}</text>
  </g>
);

const ilustraciones: Record<IdEjemplo, ReactNode> = {
  banco: (
    <>
      <text x="16" y="34" {...texto}>Tus facturas</text>
      <text x="338" y="34" {...texto}>Tu banco</text>
      {[
        { y: 54, nombre: "Luz", importe: "89 €" },
        { y: 122, nombre: "Proveedor", importe: "240 €" },
        { y: 190, nombre: "Alquiler", importe: "750 €" },
      ].map((f, i) => (
        <g key={f.nombre} data-t={i * 0.12} data-desde="-40,0"><Apunte x={16} {...f} /></g>
      ))}
      {[
        { y: 54, nombre: "Pago", importe: "240 €" },
        { y: 122, nombre: "Recibo", importe: "750 €" },
        { y: 190, nombre: "Recibo", importe: "89 €" },
      ].map((f, i) => (
        <g key={f.importe} data-t={0.2 + i * 0.12} data-desde="40,0"><Apunte x={338} margen={30} {...f} /></g>
      ))}
      <path data-t="1.1" data-traza="" d="M222 80C290 80 270 216 338 216" {...hilo} />
      <path data-t="1.7" data-traza="" d="M222 148C280 148 280 80 338 80" {...hilo} />
      <path data-t="2.3" data-traza="" d="M222 216C280 216 280 148 338 148" {...hilo} />
      {[216, 80, 148].map((y, i) => (
        <g key={y} data-t={1.6 + i * 0.6} data-desde="0,0"><Hecho x={338} y={y} /></g>
      ))}
      <g data-t="0.36" data-desde="-40,0"><Apunte x={16} y={258} nombre="Material" importe="130 €" resalta /></g>
      <g data-t="3.4" data-desde="24,0">
        <path d="M322 284H238M250 274L238 284 250 294" {...hilo} />
        <text x="338" y="291" {...texto}>Solo revisas esta</text>
      </g>
      <g data-t="3.9" data-desde="0,16">
        <path d="M16 340H544" stroke="#2a3038" strokeWidth="1.5" />
        <text x="16" y="376" {...tenue}>3 emparejadas solas</text>
        <text x="544" y="376" textAnchor="end" {...tenue}>1 por mirar</text>
      </g>
    </>
  ),
  citas: (
    <>
      <path d="M16 20H290V380H16Z" fill="#0d1116" stroke="url(#plata)" strokeWidth="2" />
      <path d="M16 72H290" stroke="#2a3038" strokeWidth="1.5" />
      <text x="36" y="54" {...texto}>Agenda de mañana</text>
      {[
        { y: 92, hora: "10:30", nombre: "Lucía" },
        { y: 188, hora: "12:00", nombre: "Óscar" },
        { y: 284, hora: "17:00", nombre: "Marta" },
      ].map((c, i) => (
        <g key={c.hora}>
          <path d={`M34 ${c.y}H272V${c.y + 76}H34Z`} {...caja} />
          <text x="50" y={c.y + 32} {...texto}>{c.hora}</text>
          <text x="50" y={c.y + 58} {...tenue}>{c.nombre}</text>
          <g data-t={2.6 + i * 0.35} data-desde="0,0"><Hecho x={242} y={c.y + 38} /></g>
        </g>
      ))}
      <path data-t="0.2" data-traza="" d="M290 100C320 100 320 84 344 84" {...hilo} />
      <g data-t="0.6" data-desde="-46,10">
        <path d="M344 40H544V128H364L344 146Z" {...viva} />
        <text x="362" y="78" {...texto}>Mañana tienes</text>
        <text x="362" y="106" {...texto}>cita a las 10:30</text>
      </g>
      <g data-t="1.6" data-desde="30,14">
        <path d="M376 172H544V240L524 224H376Z" fill="url(#plata)" />
        <text x="394" y="205" {...oscuro}>¡Allí estaré!</text>
      </g>
      <path data-t="2.1" data-traza="" d="M376 198C330 198 330 130 290 130" {...hilo} />
      <g data-t="3.7" data-desde="0,16">
        <text x="344" y="320" fontSize="34" fill="#d0d4dd" style={{ fontFamily: "var(--font-titular)" }}>3 de 3</text>
        <text x="344" y="350" {...tenue}>citas confirmadas</text>
      </g>
    </>
  ),
  panel: (
    <>
      {["Ventas", "Stock", "Facturas", "Citas"].map((nombre, i) => (
        <g key={nombre}>
          <path data-t={0.7 + i * 0.15} data-traza="" d={`M136 ${66 + i * 90}C180 ${66 + i * 90} 170 200 214 200`} {...hilo} />
          <g data-t={i * 0.12} data-desde={`${i % 2 ? -50 : -20},${i % 2 ? 26 : -26}`}>
            <path d={`M16 ${40 + i * 90}H136V${92 + i * 90}H16Z`} {...caja} />
            <text x="34" y={73 + i * 90} {...texto}>{nombre}</text>
          </g>
        </g>
      ))}
      <path d="M214 24H544V376H214Z" fill="#0d1116" stroke="url(#plata)" strokeWidth="2" />
      <path d="M214 76H544" stroke="#2a3038" strokeWidth="1.5" />
      <text x="236" y="58" {...texto}>Tu negocio hoy</text>
      {[64, 92, 78, 116, 138, 124, 156].map((alto, i) => (
        <path
          key={i}
          data-t={1.5 + i * 0.08}
          data-crece=""
          d={`M${240 + i * 41} ${256 - alto}h26V256h-26z`}
          fill={i === 6 ? "url(#plata)" : "#3a424d"}
        />
      ))}
      <path d="M236 257H524" stroke="#5f6774" strokeWidth="1.5" />
      <g data-t="2.4" data-desde="0,18">
        <path d="M236 280H372V356H236Z" {...caja} />
        <text x="252" y="310" {...tenue}>Citas hoy</text>
        <text x="252" y="340" fontSize="24" fill="#fff">12</text>
      </g>
      <g data-t="2.6" data-desde="0,18">
        <path d="M388 280H524V356H388Z" {...caja} />
        <text x="404" y="310" {...tenue}>Por cobrar</text>
        <text x="404" y="340" fontSize="24" fill="#fff">430 €</text>
      </g>
    </>
  ),
  equipo: (
    <>
      {["Pendiente", "En curso", "Hecho"].map((nombre, i) => (
        <g key={nombre}>
          <path d={`M${16 + i * 182} 20H${180 + i * 182}V300H${16 + i * 182}Z`} fill="#0d1116" stroke="#2a3038" strokeWidth="1.5" />
          <text x={34 + i * 182} y="54" {...texto}>{nombre}</text>
        </g>
      ))}
      {[
        { x: 30, y: 74, nombre: "Pedido 216", quien: "Mañana" },
        { x: 212, y: 74, nombre: "Pedido 215", quien: "Lo lleva Ana", viaja: "-182,104", t: 1.9 },
        { x: 394, y: 74, nombre: "Pedido 213", quien: "Entregado" },
      ].map((p) => (
        <g key={p.nombre} {...(p.viaja && { "data-t": p.t, "data-viaja": p.viaja })}>
          <path d={`M${p.x} ${p.y}h136v88h-136z`} {...caja} />
          <text x={p.x + 14} y={p.y + 36} {...texto}>{p.nombre}</text>
          <text x={p.x + 14} y={p.y + 64} {...tenue}>{p.quien}</text>
        </g>
      ))}
      <g data-t="0.5" data-viaja="-182,0">
        <path d="M394 178h136v88h-136z" fill="url(#plata)" />
        <text x="408" y="214" {...oscuro}>Pedido 214</text>
        <text x="408" y="242" fontSize="18" fill="#2a3038">Listo</text>
      </g>
      <g data-t="1.5" data-desde="0,26">
        <path d="M194 324H544V382H194Z" {...viva} />
        <Hecho x={226} y={353} />
        <text x="256" y="360" {...texto}>El equipo lo ve al momento</text>
      </g>
    </>
  ),
  reservas: (
    <>
      <path d="M16 20H316V380H16Z" fill="#0d1116" stroke="url(#plata)" strokeWidth="2" />
      <path d="M16 72H316" stroke="#2a3038" strokeWidth="1.5" />
      <text x="36" y="54" {...texto}>Jueves, elige tu hora</text>
      {["16:00", "16:30", "17:00", "17:30", "18:00", "18:30"].map((hora, i) => {
        const [x, y] = [36 + (i % 2) * 138, 96 + Math.floor(i / 2) * 68];
        const ocupada = i === 0 || i === 4;
        return (
          <g key={hora} data-t={i * 0.08} data-desde="0,14">
            <path d={`M${x} ${y}h122v50h-122z`} {...caja} strokeDasharray={ocupada ? "4 5" : undefined} />
            <text x={x + 61} y={y + 32} textAnchor="middle" {...(ocupada ? { ...tenue, fill: "#7b8390", textDecoration: "line-through" } : texto)}>
              {hora}
            </text>
          </g>
        );
      })}
      <g data-t="1.9" data-desde="0,0">
        <path d="M174 164h122v50h-122z" fill="url(#plata)" />
        <text x="235" y="196" textAnchor="middle" {...oscuro} fontWeight="600">17:30</text>
      </g>
      <g data-t="2.3" data-desde="0,16">
        <path d="M36 310H296V358H36Z" fill="url(#plata)" />
        <text x="166" y="341" textAnchor="middle" {...oscuro} fontWeight="600">Reservar</text>
      </g>
      <g data-t="0.7" data-viaja="150,150">
        <path d="M262 198l8 36 9-13 16-2z" fill="#fff" stroke="#07090c" strokeWidth="2" />
      </g>
      <path data-t="2.8" data-traza="" d="M296 334C336 334 320 130 352 130" {...hilo} />
      <g data-t="3.2" data-desde="34,0">
        <path d="M352 84H544V176H352Z" {...viva} />
        <text x="370" y="122" {...texto}>Nueva reserva</text>
        <text x="370" y="150" {...tenue}>Jueves, 17:30</text>
        <Hecho x={544} y={84} />
      </g>
      <g data-t="3.7" data-desde="0,16">
        <text x="352" y="250" fontSize="34" fill="#d0d4dd" style={{ fontFamily: "var(--font-titular)" }}>23:40</text>
        <text x="352" y="280" {...tenue}>Tú ya habías cerrado</text>
      </g>
    </>
  ),
  consultas: (
    <>
      <g data-t="0" data-desde="0,-18">
        <path d="M16 20H400V72H16Z" {...viva} />
        <circle cx="42" cy="44" r="8" {...hilo} />
        <path d="M48 50l7 7" {...hilo} />
        <text x="70" y="53" {...texto}>fisioterapeuta en mi barrio</text>
      </g>
      <path data-t="0.6" data-traza="" d="M208 72V104" {...hilo} />
      <path d="M16 104H400V380H16Z" fill="#0d1116" stroke="url(#plata)" strokeWidth="2" />
      <path d="M16 138H400" stroke="#2a3038" strokeWidth="1.5" />
      <path d="M34 121H44M54 121H64M74 121H84" stroke="#5f6774" strokeWidth="6" />
      {["Qué hacemos", "Dónde estamos", "Cómo reservar"].map((t, i) => (
        <g key={t} data-t={1 + i * 0.3} data-desde="-34,0">
          <path d={`M38 ${172 + i * 42}l6 6 10-12`} stroke="#fff" strokeWidth="2.5" />
          <text x="70" y={180 + i * 42} {...texto}>{t}</text>
        </g>
      ))}
      <g data-t="1.2" data-desde="30,0">
        <path d="M252 162H376V276H252Z" fill="url(#grafito)" stroke="#3a424d" strokeWidth="1.5" />
        <path d="M252 276L298 214 324 242 346 218 376 250V276Z" fill="url(#plata)" opacity=".55" />
      </g>
      <g data-t="2.1" data-desde="0,18">
        <path d="M38 304H196V354H38Z" fill="url(#plata)" />
        <text x="117" y="336" textAnchor="middle" {...oscuro} fontWeight="600">Escríbenos</text>
      </g>
      <path data-t="2.6" data-traza="" d="M196 329C300 329 330 329 330 296" {...hilo} />
      <g data-t="3" data-desde="40,20">
        <path d="M300 200H544V296H300Z" {...viva} />
        <text x="320" y="238" {...texto}>Nueva consulta</text>
        <text x="320" y="268" {...tenue}>«Quiero una cita»</text>
        <Hecho x={544} y={200} />
      </g>
    </>
  ),
  whatsapp: (
    <>
      {[
        { duda: "¿Qué horario tenéis?", respuesta: "De 9 a 20 h, sin cerrar.", ancho: 226 },
        { duda: "¿Hacéis envíos?", respuesta: "Sí, en 24-48 horas.", ancho: 184 },
        { duda: "¿Dónde estáis?", respuesta: "Te paso el mapa.", ancho: 172 },
      ].map(({ duda, respuesta, ancho }, i) => (
        <g key={duda} transform={`translate(0 ${i * 114})`}>
          <g data-t={i * 1.1} data-desde="-34,8">
            <path d={`M16 16H${16 + ancho}V60H34L16 74Z`} fill="url(#plata)" />
            <text x="34" y="45" {...oscuro}>{duda}</text>
          </g>
          <g data-t={i * 1.1 + 0.55} data-desde="34,8">
            <path d="M282 62H544V120L526 106H282Z" {...viva} />
            <text x="300" y="91" {...texto}>{respuesta}</text>
          </g>
        </g>
      ))}
      <g data-t="3.4" data-desde="0,14">
        <path d="M16 366H200M360 366H544" stroke="#2a3038" strokeWidth="1.5" />
        <text x="280" y="372" textAnchor="middle" {...tenue}>Sin tocar el móvil</text>
      </g>
    </>
  ),
  interno: (
    <>
      <g data-t="0" data-desde="-30,0">
        <path d="M16 16H410V66H36L16 82Z" fill="url(#plata)" />
        <text x="36" y="48" {...oscuro}>¿Qué garantía tiene el pedido 214?</text>
      </g>
      {["Albarán", "Factura", "Contrato", "Correo"].map((nombre, i) => (
        <g key={nombre} data-t={0.5 + i * 0.12} data-desde="0,30">
          <path d={`M${16 + i * 136} 112h88l30 28v112h-118z`} {...(i === 2 ? viva : caja)} />
          <path d={`M${32 + i * 136} 146h54M${32 + i * 136} 166h82M${32 + i * 136} 186h70`} stroke="#5f6774" strokeWidth="4" />
          <text x={32 + i * 136} y="232" {...(i === 2 ? texto : tenue)}>{nombre}</text>
        </g>
      ))}
      <path data-t="1.2" data-viaja="-403,0" d="M411 102V262" stroke="#fff" strokeWidth="2" />
      <path data-t="2.3" data-traza="" d="M347 252V300" {...hilo} />
      <g data-t="2.7" data-desde="0,20">
        <path d="M116 300H544V382H116Z" fill="#0d1116" stroke="url(#plata)" strokeWidth="2" />
        <text x="138" y="335" {...texto}>Dos años desde la entrega.</text>
        <text x="138" y="363" {...tenue}>Lo dice el contrato, página 3</text>
        <Hecho x={508} y={341} />
      </g>
    </>
  ),
};

export const Ilustracion = ({ id }: { id: IdEjemplo }) => (
  <svg
    viewBox="0 0 560 400"
    fill="none"
    aria-hidden="true"
    data-ilustracion=""
    className="block h-auto w-full overflow-visible"
  >
    {ilustraciones[id]}
  </svg>
);
