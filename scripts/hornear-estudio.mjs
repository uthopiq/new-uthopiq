/**
 * Calcula una sola vez los reflejos de la hoja 3D y los guarda en
 * public/estudio.webp. Así el móvil del visitante no tiene que hacerlo.
 *
 * Solo hace falta repetirlo si cambian las luces de abajo o la versión de Three.js:
 *   npm run estudio   y abrir en el navegador la dirección que aparece.
 */
import { createReadStream } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUERTO = 4173;

const pagina = /* html */ `<!doctype html><meta charset="utf-8"><title>Estudio</title><p>Calculando…</p>
<script type="module">
import * as THREE from "/three.module.js";
// Estudio de fotografía hecho con paneles de luz: posición, ancho, alto y fuerza.
const PANELES = [
  [[-3, 6, 3], 7, 1.3, 4.5],
  [[5, 4, 4], 1, 6, 6],
  [[-6, 1, 4], 0.8, 5, 2.6],
  [[2, -6, 3], 6, 0.8, 1.5],
  [[0, 3, -6], 9, 1.2, 3],
  [[-1.5, 2.6, 8], 3.4, 0.7, 2.4],
  [[2.5, -0.6, 8], 1.4, 1.4, 0.7],
];
const INTENSIDAD = 6; // La misma que INTENSIDAD_ESTUDIO en src/lib/hoja3d.ts
const estudio = new THREE.Scene();
estudio.background = new THREE.Color(0.018, 0.02, 0.024);
for (const [posicion, ancho, alto, fuerza] of PANELES) {
  const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  material.color.setScalar(fuerza);
  const malla = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
  malla.position.set(...posicion);
  malla.scale.set(ancho, alto, 1);
  malla.lookAt(0, 0, 0);
  estudio.add(malla);
}
const gl = new THREE.WebGLRenderer();
const mapa = new THREE.PMREMGenerator(gl).fromScene(estudio, 0.025);
// Tira de 768×248: una columna por cara del cubo y una fila por nivel de rugosidad
// (128, 64, 32, 16 y 8 px). El nivel más nítido no se guarda: el metal no lo usa.
const width = 768;
const height = 248;
const copia = new THREE.WebGLRenderTarget(width, height, { type: THREE.HalfFloatType, depthBuffer: false });
const lamina = new THREE.Mesh(
  new THREE.PlaneGeometry(2, 2),
  new THREE.ShaderMaterial({
    uniforms: { mapa: { value: mapa.texture } },
    vertexShader: "void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: \`
      uniform samplerCube mapa;
      void main() {
        vec2 p = gl_FragCoord.xy;
        float lado = 128.0, nivel = 1.0;
        for (int i = 0; i < 4; i++) if (p.y >= lado) { p.y -= lado; lado *= 0.5; nivel += 1.0; }
        int cara = int(p.x / lado);
        vec2 q = vec2(mod(p.x, lado), p.y) / lado * 2.0 - 1.0;
        vec3 d = cara == 0 ? vec3(1.0, -q.y, -q.x) : cara == 1 ? vec3(-1.0, -q.y, q.x)
          : cara == 2 ? vec3(q.x, 1.0, q.y) : cara == 3 ? vec3(q.x, -1.0, -q.y)
          : cara == 4 ? vec3(q.x, -q.y, 1.0) : vec3(-q.x, -q.y, -1.0);
        // Three.js invierte el eje X de los cubos que no ha dibujado él mismo.
        d.x = -d.x;
        gl_FragColor = vec4(cara > 5 ? vec3(0.0) : textureLod(mapa, d, nivel).rgb, 1.0);
      }\`,
    depthTest: false,
    toneMapped: false,
  }),
);
lamina.frustumCulled = false;
gl.setRenderTarget(copia);
gl.render(lamina, new THREE.Camera());
const medios = new Uint16Array(width * height * 4);
gl.readRenderTargetPixels(copia, 0, 0, width, height, medios);
const srgb = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
const salida = new Uint8Array(width * height * 3);
for (let i = 0; i < width * height; i++)
  for (let c = 0; c < 3; c++)
    salida[i * 3 + c] = Math.round(255 * srgb(Math.min(1, THREE.DataUtils.fromHalfFloat(medios[i * 4 + c]) / INTENSIDAD)));
const r = await fetch("/guardar?ancho=" + width + "&alto=" + height, { method: "POST", body: salida });
document.querySelector("p").textContent = await r.text();
</script>`;

const servidor = createServer(async (peticion, respuesta) => {
  const url = new URL(peticion.url ?? "/", `http://localhost:${PUERTO}`);
  if (/^\/three\.(module|core)\.js$/.test(url.pathname)) {
    respuesta.setHeader("Content-Type", "text/javascript");
    createReadStream(path.join(raiz, "node_modules/three/build", url.pathname)).pipe(respuesta);
  } else if (url.pathname === "/guardar" && peticion.method === "POST") {
    const trozos = [];
    for await (const trozo of peticion) trozos.push(trozo);
    const medidas = { width: Number(url.searchParams.get("ancho")), height: Number(url.searchParams.get("alto")) };
    const { size } = await sharp(Buffer.concat(trozos), { raw: { ...medidas, channels: 3 } })
      .webp({ lossless: true, effort: 6 })
      .toFile(path.join(raiz, "public/estudio.webp"));
    const aviso = `Guardado en public/estudio.webp (${medidas.width}×${medidas.height}, ${Math.round(size / 1024)} KB)`;
    respuesta.end(aviso);
    console.log(aviso);
    servidor.close();
    servidor.closeIdleConnections();
  } else {
    respuesta.setHeader("Content-Type", "text/html; charset=utf-8");
    respuesta.end(pagina);
  }
});
servidor.listen(PUERTO, "127.0.0.1", () => console.log(`Abre http://localhost:${PUERTO} en el navegador`));
