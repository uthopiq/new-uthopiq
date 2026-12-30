import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { existe } from "./material";
import { dibujarPortada } from "./portadas";

export const tamanoCompartir = { width: 1200, height: 630 };

const raiz = process.cwd();
const enBase64 = (datos: Buffer, tipo: string) => `data:${tipo};base64,${datos.toString("base64")}`;

/** Imagen para compartir en redes: el dibujo de fondo, un título y el logotipo. */
export async function imagenCompartir(titulo: string, portada = "") {
  const [fuente, fondo, logo] = await Promise.all([
    readFile(path.join(raiz, "src/assets/fuentes/Michroma-Regular.ttf")),
    sharp(Buffer.from(dibujarPortada(portada))).resize(1200, 675).png().toBuffer(),
    existe("uthopiq_texto.png") ? readFile(path.join(raiz, "public/uthopiq_texto.png")) : null,
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#040507", fontFamily: "Michroma" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- se convierte en PNG, no llega al navegador */}
        <img src={enBase64(fondo, "image/png")} width={1200} height={675} style={{ position: "absolute", top: -60, left: 0 }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: "linear-gradient(180deg, rgba(4,5,7,0.1) 25%, rgba(4,5,7,0.96) 66%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            bottom: 56,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <div style={{ display: "flex", fontSize: titulo.length > 48 ? 38 : 48, lineHeight: 1.3, color: "#ffffff" }}>
            {titulo}
          </div>
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- se convierte en PNG, no llega al navegador
            <img src={enBase64(logo, "image/png")} width={267} height={44} style={{ marginTop: 34 }} />
          ) : (
            <div style={{ display: "flex", marginTop: 32, fontSize: 28, letterSpacing: 4, color: "#d0d4dd" }}>UTHOPIQ</div>
          )}
        </div>
      </div>
    ),
    { ...tamanoCompartir, fonts: [{ name: "Michroma", data: fuente, weight: 400, style: "normal" }] },
  );
}
