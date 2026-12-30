import * as THREE from "three";

type Punto = [number, number];

/** Los dos bordes del trazo del logo (ver TRAZO_HOJA), ambos de izquierda a derecha. */
const BORDE_SUPERIOR: Punto[] = [[0, 496], [290, 316], [660, 158], [1200, 2]];
const BORDE_INFERIOR: Punto[] = [[0, 496], [460, 286], [762, 165], [1200, 2]];

/** La hoja real es finísima: en 3D se ensancha un poco para que se lea el metal. */
const GROSOR = 1.75;
const FILO = 0.62;
const TORSION = 1.15;

function bezier(p: Punto[], t: number, eje: 0 | 1) {
  const [a, b, c, d] = p as [Punto, Punto, Punto, Punto];
  const u = 1 - t;
  return u * u * u * a[eje] + 3 * u * u * t * b[eje] + 3 * u * t * t * c[eje] + t * t * t * d[eje];
}

/** Altura del borde en una x dada, por bisección. */
function alturaEn(borde: Punto[], x: number) {
  let desde = 0;
  let hasta = 1;
  for (let i = 0; i < 24; i++) {
    const medio = (desde + hasta) / 2;
    if (bezier(borde, medio, 0) < x) desde = medio;
    else hasta = medio;
  }
  return bezier(borde, (desde + hasta) / 2, 1);
}

/**
 * Extruye el trazo del logo con un bisel hasta un filo central, como una hoja
 * de verdad: cuatro caras planas a lo ancho y suaves a lo largo. Mide 1 de largo.
 */
export function crearGeometriaHoja(tramos: number) {
  const posiciones: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const contorno = Array.from({ length: tramos + 1 }, (_, i) => {
    // Más tramos en las puntas, donde la hoja se afila.
    const t = 0.5 - Math.cos((i / tramos) * Math.PI) / 2;
    const x = t * 1200;
    const arriba = alturaEn(BORDE_SUPERIOR, x);
    const abajo = alturaEn(BORDE_INFERIOR, x);
    const centro = (arriba + abajo) / 2;
    const medio = ((abajo - arriba) / 2) * GROSOR;
    const giro = (t - 0.45) * TORSION;
    const fondo = Math.sin(t * Math.PI) * 26;
    const punto = (dy: number, dz: number) =>
      new THREE.Vector3(
        x - 600,
        250 - centro + dy * Math.cos(giro) - dz * Math.sin(giro),
        fondo + dy * Math.sin(giro) + dz * Math.cos(giro),
      ).divideScalar(1200);
    return {
      t,
      // En orden: borde superior, filo delantero, borde inferior, filo trasero.
      puntos: [punto(medio, 0), punto(0, medio * FILO), punto(-medio, 0), punto(0, -medio * FILO)],
    };
  });

  for (let cara = 0; cara < 4; cara++) {
    const base = posiciones.length / 3;
    contorno.forEach(({ t, puntos }) => {
      const a = puntos[cara]!;
      const b = puntos[(cara + 1) % 4]!;
      posiciones.push(a.x, a.y, a.z, b.x, b.y, b.z);
      uvs.push(t, cara, t, cara + 1);
    });
    for (let i = 0; i < tramos; i++) {
      const v = base + i * 2;
      indices.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
    }
  }

  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute("position", new THREE.Float32BufferAttribute(posiciones, 3));
  geometria.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometria.setIndex(indices);
  geometria.computeVertexNormals();
  return geometria;
}

/** Metal cepillado: vetas finas a lo largo de la hoja y un destello que la recorre. */
export function crearMetal() {
  const uniformes = { uOpacidad: { value: 0 }, uDestello: { value: 0 } };
  const material = new THREE.MeshStandardMaterial({
    color: "#d0d4dd",
    metalness: 1,
    roughness: 0.34,
    side: THREE.DoubleSide,
    transparent: true,
  });
  material.defines = { ...material.defines, USE_UV: "" };
  material.onBeforeCompile = (programa) => {
    Object.assign(programa.uniforms, uniformes);
    programa.fragmentShader = programa.fragmentShader
      .replace(
        "#include <common>",
        /* glsl */ `#include <common>
        uniform float uOpacidad;
        uniform float uDestello;
        float azar(float n) { return fract(sin(n * 91.345) * 47453.5453); }
        // Vetas a una escala dada. Se apagan solas cuando serían más finas que un píxel.
        float capa(vec2 uv, float cuantas) {
          float fila = uv.y * cuantas;
          float a = azar(floor(fila));
          float b = azar(floor(fila) + 1.0);
          float valor = mix(a, b, smoothstep(0.0, 1.0, fract(fila)));
          valor += 0.25 * sin(uv.x * (22.0 + a * 16.0) + a * 40.0) * b;
          return mix(0.5, valor, 1.0 - smoothstep(0.25, 0.7, fwidth(fila)));
        }
        float veta(vec2 uv) {
          return capa(uv, 7.0) * 0.4 + capa(uv, 19.0) * 0.6;
        }`,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        /* glsl */ `#include <roughnessmap_fragment>
        float vetas = veta(vUv);
        roughnessFactor = clamp(roughnessFactor + (vetas - 0.5) * 0.3, 0.14, 1.0);`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        /* glsl */ `#include <normal_fragment_maps>
        normal = normalize(normal + vec3(0.0, (vetas - 0.5) * 0.09, 0.0));`,
      )
      .replace(
        "#include <opaque_fragment>",
        /* glsl */ `
        float banda = smoothstep(0.05, 0.0, abs(vUv.x - uDestello * 1.3 + 0.15));
        outgoingLight += vec3(0.9) * banda * (0.35 + 0.65 * vetas);
        // Suaviza el contorno: los bordes de la hoja están en v = 0, 2 y 4.
        float borde = abs(mod(vUv.y + 1.0, 2.0) - 1.0) / max(fwidth(vUv.y), 0.0001);
        diffuseColor.a *= uOpacidad * smoothstep(0.0, 1.6, borde);
        #include <opaque_fragment>`,
      );
  };
  const actualizar = (opacidad: number, destello: number) => {
    uniformes.uOpacidad.value = opacidad;
    uniformes.uDestello.value = destello;
  };
  return { material, actualizar };
}

/** Fuerza de la luz más intensa del estudio: la imagen guarda valores de 0 a 1. */
export const INTENSIDAD_ESTUDIO = 6;

/**
 * Reflejos de un estudio de fotografía, ya calculados en public/estudio.webp.
 * Calcularlos al vuelo bloqueaba el móvil (ver scripts/hornear-estudio.mjs).
 */
export async function cargarEstudio() {
  const tira = await new THREE.ImageLoader().loadAsync("/estudio.webp");
  const lienzo = document.createElement("canvas");
  lienzo.width = lienzo.height = 256;
  const pincel = lienzo.getContext("2d", { willReadFrequently: true });
  if (!pincel) throw new Error("Sin lienzo 2D");

  /** Las seis caras de un nivel, tomadas de la fila que empieza en `y`. */
  const caras = (lado: number, y: number, origen: number) =>
    Array.from({ length: 6 }, (_, cara) => {
      pincel.drawImage(tira, cara * origen, y, origen, origen, 0, 0, lado, lado);
      const { data } = pincel.getImageData(0, 0, lado, lado);
      const textura = new THREE.DataTexture(data, lado, lado);
      textura.needsUpdate = true;
      return textura;
    });
  const nivel = (lado: number, y: number, origen = lado) =>
    new THREE.CubeTexture(caras(lado, y, origen));

  // El primer nivel (reflejo de espejo) y el último no se usan: solo completan el cubo.
  const estudio = nivel(256, 0, 128);
  estudio.mipmaps = [
    nivel(128, 0), nivel(64, 128), nivel(32, 192), nivel(16, 224), nivel(8, 240), nivel(4, 240, 8),
  ];
  estudio.colorSpace = THREE.SRGBColorSpace;
  estudio.generateMipmaps = false;
  estudio.minFilter = THREE.LinearMipmapLinearFilter;
  estudio.isPMREMTexture = true;
  estudio.needsUpdate = true;
  return estudio;
}
