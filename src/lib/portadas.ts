/**
 * Portadas del blog, dibujadas por código en 1200 × 675. Todas comparten el metal,
 * los planos biselados y la hoja del logo; cada una explica el tema de su artículo.
 */
import { TRAZO_HOJA } from "./hoja";

const DEFINICIONES = `<defs>
<linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".4" stop-color="#b4bac5"/><stop offset=".62" stop-color="#eceef2"/><stop offset="1" stop-color="#7d8491"/></linearGradient>
<linearGradient id="o" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7d8491"/><stop offset="1" stop-color="#3a414b"/></linearGradient>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#262c34"/><stop offset="1" stop-color="#0b0e12"/></linearGradient>
<linearGradient id="h" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#5d6571"/><stop offset=".35" stop-color="#c5cad4"/><stop offset=".55" stop-color="#fff"/><stop offset=".75" stop-color="#9aa1ad"/><stop offset="1" stop-color="#fff"/></linearGradient>
<linearGradient id="f" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="p" x1="0" y1="0" x2=".6" y2=".7"><stop stop-color="#0b0e12"/><stop offset="1" stop-color="#232930"/></linearGradient>
<linearGradient id="q" x1="1" y1="1" x2=".4" y2=".3"><stop stop-color="#0b0e12"/><stop offset="1" stop-color="#232930"/></linearGradient>
<radialGradient id="l"><stop stop-color="#1d232a"/><stop offset="1" stop-color="#040507" stop-opacity="0"/></radialGradient>
</defs>`;

/** Rectángulo con las esquinas biseladas, como las aristas del cartel de la marca. */
const placa = (x: number, y: number, w: number, h: number, relleno = "url(#g)", borde = "url(#m)", c = 14) =>
  `<path d="M${x + c} ${y}H${x + w}V${y + h - c}L${x + w - c} ${y + h}H${x}V${y + c}Z" fill="${relleno}" stroke="${borde}" stroke-width="2"/>`;
const rayas = (x: number, y: number, anchos: number[], paso = 18, color = "#5f6774", grosor = 6) =>
  `<path d="${anchos.map((w, i) => `M${x} ${y + i * paso}h${w}`).join("")}" stroke="${color}" stroke-width="${grosor}"/>`;
const visto = (x: number, y: number, e = 1, color = "#fff") =>
  `<path d="M${x} ${y}l${10 * e} ${10 * e} ${20 * e}-${23 * e}" stroke="${color}" stroke-width="${4 * e}" fill="none"/>`;
const hilo = (d: string, ancho = 2) => `<path d="${d}" stroke="url(#m)" stroke-width="${ancho}" fill="none"/>`;
const factura = (x: number, y: number, giro = 0, e = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${giro}) scale(${e})"><path d="M0 0H92L124 32V168H0Z" fill="url(#g)" stroke="url(#m)" stroke-width="2"/><path d="M92 0V32H124" fill="none" stroke="#a7aeb9" stroke-width="2"/>${rayas(22, 58, [78, 78, 52], 20)}<path d="M66 138h36" stroke="#d0d4dd" stroke-width="8"/></g>`;
const globo = (x: number, y: number, w: number, h: number, lado: "i" | "d", relleno = "url(#g)", borde = "url(#m)") =>
  lado === "i"
    ? `<path d="M${x} ${y}H${x + w}V${y + h}H${x + 34}L${x} ${y + h + 30}Z" fill="${relleno}" stroke="${borde}" stroke-width="2"/>`
    : `<path d="M${x} ${y}H${x + w}V${y + h + 30}L${x + w - 34} ${y + h}H${x}Z" fill="${relleno}" stroke="${borde}" stroke-width="2"/>`;

const persona = (x: number, y: number, r: number) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#g)" stroke="url(#m)" stroke-width="2"/><circle cx="${x}" cy="${y - r * 0.22}" r="${r * 0.28}" fill="#d0d4dd"/><path d="M${x - r * 0.52} ${y + r * 0.55}a${r * 0.52} ${r * 0.42} 0 0 1 ${r * 1.04} 0" fill="#d0d4dd"/>`;

const dibujos: Record<string, () => string> = {
  // Dos piezas que encajan: así se entienden dos programas.
  "integracion-api-negocios": () => `
    ${placa(150, 210, 330, 260)}${rayas(190, 262, [150, 210, 120], 30)}
    ${placa(720, 210, 330, 260)}${rayas(830, 262, [150, 180, 110], 30)}
    <path d="M480 286H566V322H532V358H566V394H480Z" fill="url(#m)"/>
    <path d="M720 268H626V304H604V376H626V412H720Z" fill="url(#o)" stroke="#d0d4dd" stroke-width="2"/>
    <path d="M626 322H594M626 358H594" stroke="#fff" stroke-width="10"/>`,
  // Todos los contactos giran alrededor de una misma ficha.
  "crm-integrado-ventas": () => {
    const satelites = [200, 262, 325, 28, 90, 145].map((g) => {
      const a = (g * Math.PI) / 180;
      return [600 + Math.cos(a) * 340, 337 + Math.sin(a) * 225] as const;
    });
    return `<ellipse cx="600" cy="337" rx="340" ry="225" fill="none" stroke="#3a414b" stroke-width="2"/>
    ${satelites.map(([x, y]) => `<path d="M600 337L${x} ${y}" stroke="#5f6774" stroke-width="1.5"/>`).join("")}
    ${satelites.map(([x, y], i) => persona(x, y, i % 2 ? 34 : 44)).join("")}
    ${placa(455, 222, 290, 230)}${persona(518, 290, 36)}${rayas(576, 276, [130, 86], 24, "#d0d4dd", 8)}${rayas(486, 360, [226, 190, 140], 24)}`;
  },
  // La conversación que se atiende sola, como una onda de voz dentro de un mensaje.
  "ia-transformando-atencion-cliente": () => `
    ${globo(190, 130, 420, 130, "i", "url(#g)", "url(#o)")}${rayas(230, 176, [300, 220], 34)}
    ${globo(420, 320, 590, 190, "d")}
    ${Array.from({ length: 23 }, (_, i) => {
      const alto = 18 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31)) * 118;
      return `<path d="M${462 + i * 23} ${415 - alto / 2}v${alto}" stroke="url(#o)" stroke-width="8"/><path d="M${462 + i * 23} ${415 - alto / 2}v${alto * 0.62}" stroke="#eceef2" stroke-width="8"/>`;
    }).join("")}`,
  // Las facturas entran solas en su carpeta.
  "automatizar-facturas-pyme": () => `
    <path d="M330 300H480L520 344H880V560H330Z" fill="#0b0e12" stroke="#5f6774" stroke-width="2"/>
    ${factura(300, 60, -16, 0.92)}${factura(500, 120, -5, 1.05)}${factura(690, 150, 7, 1.1)}
    <path d="M300 392H910L880 570H330Z" fill="url(#g)" stroke="url(#m)" stroke-width="2.5"/>
    ${rayas(376, 452, [190, 120], 30, "#d0d4dd", 9)}${visto(790, 480, 1.9)}`,
  // Un escaparate que también es una ventana del navegador.
  "web-negocio-local-que-debe-tener": () => `
    ${placa(290, 120, 620, 430)}
    <path d="M290 172H910" stroke="#5f6774" stroke-width="2"/><path d="M322 146h12M346 146h12M370 146h12" stroke="#a7aeb9" stroke-width="9"/><path d="M430 146h330" stroke="#2f3640" stroke-width="18"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${322 + i * 93} 196h93v54a46.5 34 0 0 1-93 0z" fill="${i % 2 ? "url(#g)" : "url(#m)"}" stroke="#7d8491" stroke-width="1.5"/>`).join("")}
    ${placa(346, 322, 270, 196, "#0b0e12", "url(#o)", 8)}${placa(376, 396, 62, 92, "url(#o)", "#a7aeb9", 6)}${placa(458, 366, 62, 122, "url(#m)", "#a7aeb9", 6)}${placa(540, 416, 46, 72, "url(#o)", "#a7aeb9", 6)}
    ${placa(666, 322, 186, 228, "url(#g)", "url(#m)", 8)}<path d="M826 430v34" stroke="#fff" stroke-width="7"/>`,
  // Un móvil que contesta.
  "asistente-whatsapp-negocio": () => `
    <rect x="462" y="62" width="276" height="560" rx="40" fill="url(#g)" stroke="url(#m)" stroke-width="5"/><path d="M560 92h80" stroke="#5f6774" stroke-width="8" stroke-linecap="round"/>
    ${globo(270, 150, 320, 84, "i", "#12171b", "url(#o)")}${rayas(302, 182, [210, 150], 24)}
    ${globo(556, 278, 370, 112, "d", "url(#m)", "#fff")}${rayas(592, 316, [280, 210], 34, "#1b2027", 9)}
    ${globo(270, 446, 270, 74, "i", "#12171b", "url(#o)")}${visto(306, 482, 1.2, "#d0d4dd")}${rayas(356, 484, [130], 20)}`,
  // Un plano de calles con el punto que todos buscan.
  "aparecer-google-maps-alicante": () => `
    <g transform="translate(600 430) scale(1 .5) rotate(-40)">
      <rect x="-330" y="-330" width="660" height="660" fill="url(#g)" stroke="url(#m)" stroke-width="3"/>
      ${[-220, -90, 60, 210].map((v) => `<path d="M${v} -330V330M-330 ${v * 0.9}H330" stroke="#5f6774" stroke-width="${v === 60 ? 20 : 9}"/>`).join("")}
      ${[[-200, -180, 90, 85], [-60, -180, 98, 85], [85, 80, 100, 95], [-200, 75, 92, 100], [85, -180, 104, 85]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2f3640"/>`).join("")}
      <circle cx="20" cy="20" r="110" fill="none" stroke="#d0d4dd" stroke-width="3"/><circle cx="20" cy="20" r="54" fill="none" stroke="#fff" stroke-width="4"/>
    </g>
    <path d="M622 432C560 330 510 280 510 202a112 112 0 0 1 224 0c0 78-50 128-112 230Z" fill="url(#m)" stroke="#fff" stroke-width="2"/><circle cx="622" cy="202" r="44" fill="#07090c"/>`,
  // El calendario que avisa antes de cada cita.
  "reducir-plantones-citas": () => `
    ${placa(270, 130, 520, 420)}<path d="M270 226H790" stroke="url(#m)" stroke-width="2"/><path d="M380 104v56M680 104v56" stroke="url(#m)" stroke-width="12"/>
    ${Array.from({ length: 15 }, (_, i) => {
      const x = 306 + (i % 5) * 92;
      const y = 258 + Math.floor(i / 5) * 92;
      return [2, 6, 13].includes(i) ? placa(x, y, 76, 72, "url(#m)", "#fff", 6) + visto(x + 22, y + 38, 1, "#07090c") : placa(x, y, 76, 72, "#12171b", "#3a414b", 6);
    }).join("")}
    <circle cx="812" cy="424" r="132" fill="url(#g)" stroke="url(#m)" stroke-width="5"/><path d="M812 344v80l54 38" stroke="#fff" stroke-width="9" fill="none"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M812 306v14" stroke="#a7aeb9" stroke-width="4" transform="rotate(${i * 30} 812 424)"/>`).join("")}`,
  // Lo estándar frente a lo que encaja contigo.
  "app-a-medida-o-programa": () => `
    ${placa(150, 160, 370, 360, "url(#g)", "url(#o)")}
    ${[0, 1, 2].flatMap((f) => [0, 1, 2].map((c) => placa(186 + c * 104, 196 + f * 100, 88, 84, "#12171b", "#5f6774", 6))).join("")}
    <path d="M690 160H1050V520H690V404C742 424 782 392 782 340S742 256 690 276Z" fill="url(#g)" stroke="url(#m)" stroke-width="3"/>
    <path d="M640 276C692 256 732 288 732 340S692 424 640 404V450H590V230H640Z" fill="url(#m)" transform="translate(28 0)"/>
    ${rayas(836, 262, [160, 120, 160], 56, "#7d8491", 10)}`,
  // De muchas tablas sueltas a una sola pantalla.
  "hojas-de-calculo-a-panel": () => {
    const tabla = (x: number, y: number, g: number) =>
      `<g transform="translate(${x} ${y}) rotate(${g})"><rect width="190" height="130" fill="url(#g)" stroke="url(#o)" stroke-width="2"/><path d="M0 32H190M0 64H190M0 96H190M62 0V130M126 0V130" stroke="#5f6774" stroke-width="1.5"/><rect x="63" y="33" width="62" height="30" fill="#7d8491"/></g>`;
    return `${tabla(110, 90, -14)}${tabla(210, 210, 9)}${tabla(90, 330, -6)}${tabla(230, 430, 13)}
    ${hilo("M400 190C480 200 480 300 560 320")}${hilo("M430 290C490 300 500 325 560 332")}${hilo("M330 390C450 400 480 350 560 344")}${hilo("M430 500C500 480 500 370 560 356")}
    ${placa(560, 130, 510, 420)}<path d="M560 190H1070" stroke="#5f6774" stroke-width="2"/>${rayas(594, 162, [130], 1, "#d0d4dd", 10)}
    ${[120, 190, 150, 240, 210].map((alto, i) => `<rect x="${600 + i * 54}" y="${508 - alto}" width="34" height="${alto}" fill="${i === 3 ? "url(#m)" : "url(#o)"}"/>`).join("")}
    ${placa(898, 224, 136, 124, "#12171b", "url(#o)", 8)}${rayas(922, 262, [88, 60], 40, "#d0d4dd", 9)}${placa(898, 376, 136, 134, "#12171b", "url(#o)", 8)}${visto(944, 444, 1.7)}`;
  },
  // El marcador de velocidad de tu web.
  "velocidad-web-clientes": () => {
    const marca = (g: number, r1: number, r2: number) => {
      const a = (g * Math.PI) / 180;
      return `M${600 + Math.cos(a) * r1} ${470 + Math.sin(a) * r1}L${600 + Math.cos(a) * r2} ${470 + Math.sin(a) * r2}`;
    };
    return `<path d="M230 470a370 370 0 0 1 740 0Z" fill="url(#g)" stroke="url(#m)" stroke-width="4"/>
    ${Array.from({ length: 41 }, (_, i) => `<path d="${marca(180 + i * 4.5, i % 5 ? 318 : 292, 346)}" stroke="${i > 30 ? "#fff" : "#5f6774"}" stroke-width="${i % 5 ? 3 : 7}"/>`).join("")}
    <path d="M600 470m-210 0a210 210 0 0 1 420 0" fill="none" stroke="#3a414b" stroke-width="2"/>
    <path d="M588 452L836 262 616 486Z" fill="url(#m)"/><circle cx="600" cy="470" r="38" fill="url(#o)" stroke="#fff" stroke-width="3"/>
    <path d="M230 512H970" stroke="url(#m)" stroke-width="3"/>${rayas(420, 552, [360], 1, "#3a414b", 12)}<path d="M420 552h306" stroke="url(#m)" stroke-width="12"/>`;
  },
  // Una escalera: se empieza por el primer peldaño.
  "que-automatizar-primero": () => `
    ${[0, 1, 2, 3].map((i) => {
      const x = 170 + i * 215;
      const y = 440 - i * 92;
      const claro = i === 0;
      return `<path d="M${x} ${y}h200v${586 - y}h-200z" fill="${claro ? "url(#m)" : "url(#g)"}" stroke="${claro ? "#fff" : "url(#o)"}" stroke-width="2"/><path d="M${x} ${y}l34-26h200l-34 26z" fill="${claro ? "#fff" : "#2f3640"}" stroke="${claro ? "#fff" : "#7d8491"}" stroke-width="1.5"/>${claro ? visto(x + 68, y + 84, 2, "#07090c") : rayas(x + 40, y + 58, [120, 80], 26)}`;
    }).join("")}`,
};

/** SVG completo de una portada. `giro` cambia la composición para que no haya dos iguales. */
export function dibujarPortada(slug: string): string {
  const dibujo = dibujos[slug];
  const n = Math.max(0, Object.keys(dibujos).indexOf(slug));
  const espejo = n % 2 === 1;
  const alto = 40 + ((n * 47) % 120);
  const fondo = `<rect width="1200" height="675" fill="#040507"/>
  <ellipse cx="${espejo ? 930 : 270}" cy="${espejo ? 560 : 90}" rx="640" ry="420" fill="url(#l)"/>
  <path d="M0 0H${330 + alto}L0 ${(330 + alto) * 0.84}Z" fill="url(#p)"/><path d="M0 ${(330 + alto) * 0.84}L${330 + alto} 0" stroke="url(#f)" stroke-width="2"/>
  <path d="M1200 675H${860 - alto}L1200 ${675 - (340 + alto) * 0.84}Z" fill="url(#q)"/><path d="M${860 - alto} 675L1200 ${675 - (340 + alto) * 0.84}" stroke="url(#f)" stroke-width="2"/>
  <path d="M${alto} 675L${alto + 804} 0M${alto + 420} 675L1200 ${675 - (780 - alto) * 0.84}" stroke="#2a3038" stroke-width="1.5"/>`;
  const hojaLejos = `<g transform="translate(-60 ${70 + (n % 3) * 26}) scale(1.1)" opacity=".5"><path d="${TRAZO_HOJA}" fill="url(#h)"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" fill="none">${DEFINICIONES}${fondo}${hojaLejos}${dibujo ? dibujo() : `<g transform="translate(120 110) scale(.8)"><path d="${TRAZO_HOJA}" fill="url(#h)" stroke="url(#h)" stroke-width="14"/></g>`}</svg>`;
}
