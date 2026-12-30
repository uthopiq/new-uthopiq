"use client";

import { PerformanceMonitor } from "@react-three/drei/core/PerformanceMonitor";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import * as THREE from "three";
import { poseActual, visibilidadHoja } from "@/lib/hoja";
import { cargarEstudio, crearGeometriaHoja, crearMetal, INTENSIDAD_ESTUDIO } from "@/lib/hoja3d";

interface Propiedades {
  alEstarLista: () => void;
  alFallar: () => void;
}

interface PropiedadesHoja extends Propiedades {
  alPrepararse: () => void;
  tactil: boolean;
}

const GRADOS = Math.PI / 180;

function HojaMetal({ alEstarLista, alFallar, alPrepararse, tactil }: PropiedadesHoja) {
  // Se leen al usarlos: la escena y la cámara son objetos que Three.js modifica.
  const leer = useThree((estado) => estado.get);
  const size = useThree((estado) => estado.size);
  const hoja = useRef<THREE.Mesh>(null);
  const luz = useRef<THREE.PointLight>(null);
  const cursor = useRef({ x: 0.35, y: -0.3, sx: 0.35, sy: -0.3 });
  const vida = useRef({ fotogramas: 0, tiempo: 0 });

  const geometria = useMemo(() => crearGeometriaHoja(tactil ? 56 : 120), [tactil]);
  const metal = useMemo(() => crearMetal(), []);

  // El metal se compila en segundo plano; hasta entonces se ve la hoja en SVG.
  const avisos = useRef({ alFallar, alPrepararse });
  useEffect(() => {
    let cancelado = false;
    let estudio: THREE.Texture | undefined;
    const preparar = async () => {
      const { gl, scene, camera } = leer();
      estudio = await cargarEstudio();
      if (cancelado) return estudio.dispose();
      scene.environment = estudio;
      scene.environmentIntensity = INTENSIDAD_ESTUDIO;
      await gl.compileAsync(scene, camera);
      if (!cancelado) avisos.current.alPrepararse();
    };
    preparar().catch(() => !cancelado && avisos.current.alFallar());
    return () => {
      cancelado = true;
      leer().scene.environment = null;
      estudio?.dispose();
      geometria.dispose();
      metal.material.dispose();
    };
  }, [leer, geometria, metal]);

  // Una unidad de la escena equivale a un píxel en el plano central.
  useEffect(() => {
    const { camera } = leer();
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    const distancia = size.height / 2 / Math.tan((camera.fov / 2) * GRADOS);
    camera.position.set(0, 0, distancia);
    camera.near = distancia / 20;
    camera.far = distancia * 4;
    camera.updateProjectionMatrix();
  }, [leer, size]);

  useEffect(() => {
    if (tactil) return;
    const mover = (e: PointerEvent) => {
      cursor.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      cursor.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", mover, { passive: true });
    return () => window.removeEventListener("pointermove", mover);
  }, [tactil]);

  useFrame(({ scene }, delta) => {
    const malla = hoja.current;
    if (!malla) return;
    const dt = Math.min(delta, 0.05);
    const v = vida.current;
    const c = cursor.current;
    v.tiempo += dt;
    if (tactil) {
      c.x = Math.sin(v.tiempo * 0.35) * 0.8;
      c.y = Math.cos(v.tiempo * 0.27) * 0.5;
    }
    const k = 1 - Math.exp(-dt * 3.2);
    c.sx += (c.x - c.sx) * k;
    c.sy += (c.y - c.sy) * k;

    const p = poseActual;
    malla.position.set(p.x * size.width, -p.y * size.height, 0);
    malla.scale.setScalar(p.largo);
    malla.rotation.set(
      p.vuelco * GRADOS + c.sy * 0.16 + Math.sin(v.tiempo * 0.5) * 0.05,
      c.sx * 0.16 + Math.sin(v.tiempo * 0.37) * 0.04,
      p.giro * GRADOS,
      "ZXY",
    );
    luz.current?.position.set(c.sx * size.width * 0.5, c.sy * size.height * 0.5, size.height * 0.45);
    scene.environmentRotation.set(c.sy * 0.35, c.sx * 0.55, 0);
    // Un destello recorre el filo cada pocos segundos.
    metal.actualizar(p.opacidad, ((v.tiempo + 0.4) % 7) / 1.9);

    v.fotogramas += 1;
    if (v.fotogramas === 3) alEstarLista();
  });

  return (
    <>
      <pointLight ref={luz} intensity={2.4} decay={0} color="#ffffff" />
      <mesh ref={hoja} geometry={geometria} material={metal.material} frustumCulled={false} />
    </>
  );
}

/** Si el 3D falla por cualquier motivo, se queda la hoja en SVG. */
class Resguardo extends Component<{ alFallar: () => void; children: ReactNode }, { roto: boolean }> {
  state = { roto: false };
  static getDerivedStateFromError() {
    return { roto: true };
  }
  componentDidCatch() {
    this.props.alFallar();
  }
  render() {
    return this.state.roto ? null : this.props.children;
  }
}

const suscribirPestana = (oyente: () => void) => {
  document.addEventListener("visibilitychange", oyente);
  return () => document.removeEventListener("visibilitychange", oyente);
};

/** El único lienzo WebGL de la web. Se detiene si la hoja no se ve o la pestaña está oculta. */
export default function Lienzo({ alEstarLista, alFallar }: Propiedades) {
  const [tactil] = useState(() => window.matchMedia("(pointer: coarse)").matches);
  const [densidad, setDensidad] = useState(() =>
    Math.min(window.devicePixelRatio, window.matchMedia("(pointer: coarse)").matches ? 1.5 : 2),
  );
  const [preparado, setPreparado] = useState(false);
  const seVe = useSyncExternalStore(visibilidadHoja.suscribir, visibilidadHoja.leer);
  const pestana = useSyncExternalStore(suscribirPestana, () => !document.hidden);

  return (
    <Resguardo alFallar={alFallar}>
      <Canvas
        frameloop={preparado && seVe && pestana ? "always" : "never"}
        dpr={densidad}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 26 }}
        resize={{ scroll: false }}
        style={{ position: "absolute", inset: 0, pointerEvents: "none", visibility: seVe ? "visible" : "hidden" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.domElement.addEventListener("webglcontextlost", alFallar, { once: true });
        }}
      >
        <PerformanceMonitor
          onDecline={() => setDensidad((d) => Math.max(0.75, d * 0.7))}
          flipflops={4}
          onFallback={() => setDensidad(0.75)}
        >
          <HojaMetal
            alEstarLista={alEstarLista}
            alFallar={alFallar}
            alPrepararse={() => setPreparado(true)}
            tactil={tactil}
          />
        </PerformanceMonitor>
      </Canvas>
    </Resguardo>
  );
}
