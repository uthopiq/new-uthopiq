/**
 * Genera el favicon y los iconos a partir de public/uthopiq_logo.png.
 *
 * - Si falta el PNG, usa la hoja del logo como icono provisional.
 * - Si un icono de public/ lo has puesto tú, no lo toca. Reconoce los suyos por
 *   la huella guardada en scripts/iconos-generados.json.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publico = path.join(raiz, "public");
const registro = path.join(raiz, "scripts", "iconos-generados.json");
const emblema = path.join(publico, "uthopiq_logo.png");

const hojaProvisional = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="620" viewBox="0 -60 1200 620">
    <defs><linearGradient id="m" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#a7aeb9"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#d0d4dd"/></linearGradient></defs>
    <path d="M0 496C290 316 660 158 1200 2 762 165 460 286 0 496Z" fill="url(#m)" stroke="url(#m)" stroke-width="34" stroke-linejoin="round"/>
  </svg>`,
);

/** Cuadrado negro con el emblema centrado. */
async function cuadrado({ lado, ocupa, radio }) {
  const origen = existsSync(emblema) ? await sharp(emblema).trim().toBuffer() : hojaProvisional;
  const logo = await sharp(origen)
    .resize({ width: Math.round(lado * ocupa), height: Math.round(lado * ocupa), fit: "inside" })
    .toBuffer();
  const fondo = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${lado}" height="${lado}"><rect width="${lado}" height="${lado}" rx="${lado * radio}" fill="#040507"/></svg>`,
  );
  return sharp(fondo).composite([{ input: logo, gravity: "centre" }]).png().toBuffer();
}

/** Un .ico es una cabecera mínima seguida de imágenes PNG. */
function ico(imagenes) {
  const cabecera = Buffer.alloc(6 + 16 * imagenes.length);
  cabecera.writeUInt16LE(1, 2);
  cabecera.writeUInt16LE(imagenes.length, 4);
  let posicion = cabecera.length;
  imagenes.forEach(({ lado, datos }, i) => {
    const e = 6 + 16 * i;
    cabecera.writeUInt8(lado, e);
    cabecera.writeUInt8(lado, e + 1);
    cabecera.writeUInt16LE(1, e + 4);
    cabecera.writeUInt16LE(32, e + 6);
    cabecera.writeUInt32LE(datos.length, e + 8);
    cabecera.writeUInt32LE(posicion, e + 12);
    posicion += datos.length;
  });
  return Buffer.concat([cabecera, ...imagenes.map((x) => x.datos)]);
}

const iconos = {
  "favicon.ico": async () =>
    ico(
      await Promise.all(
        [16, 32, 48].map(async (lado) => ({
          lado,
          datos: await cuadrado({ lado, ocupa: 0.86, radio: 0.2 }),
        })),
      ),
    ),
  "icon-192.png": () => cuadrado({ lado: 192, ocupa: 0.78, radio: 0.2 }),
  "icon-512.png": () => cuadrado({ lado: 512, ocupa: 0.78, radio: 0.2 }),
  // Apple y Android recortan las esquinas por su cuenta: aquí el cuadrado va entero.
  "apple-touch-icon.png": () => cuadrado({ lado: 180, ocupa: 0.74, radio: 0 }),
  "icon-maskable-512.png": () => cuadrado({ lado: 512, ocupa: 0.58, radio: 0 }),
};

const huella = (datos) => createHash("sha256").update(datos).digest("hex");

try {
  const previas = existsSync(registro) ? JSON.parse(readFileSync(registro, "utf8")) : {};
  const nuevas = {};
  for (const [nombre, crear] of Object.entries(iconos)) {
    const destino = path.join(publico, nombre);
    if (existsSync(destino) && huella(readFileSync(destino)) !== previas[nombre]) {
      console.log(`iconos: ${nombre} es tuyo, se respeta.`);
      continue;
    }
    const datos = await crear();
    writeFileSync(destino, datos);
    nuevas[nombre] = huella(datos);
  }
  writeFileSync(registro, `${JSON.stringify(nuevas, null, 2)}\n`);
  console.log(
    existsSync(emblema)
      ? "iconos: generados con uthopiq_logo.png."
      : "iconos: falta public/uthopiq_logo.png, se usa la hoja como icono provisional.",
  );
} catch (error) {
  // Un fallo con los iconos nunca debe impedir que se compile la web.
  console.warn("iconos: no se han podido generar.", error instanceof Error ? error.message : error);
}
