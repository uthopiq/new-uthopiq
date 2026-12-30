"use client";

import { ArrowLeft, ArrowRight, ChevronDown, CircleAlert } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { limites, sectores } from "@/content/auditoria";
import { Calendario } from "./Calendario";

type Campo = "nombre" | "negocio" | "sector" | "tiempo";
type Respuestas = Record<Campo, string>;
type Errores = Partial<Record<Campo, string>>;

const campos: Campo[] = ["nombre", "negocio", "sector", "tiempo"];
const vacio: Respuestas = { nombre: "", negocio: "", sector: "", tiempo: "" };
const ESPERA_MAXIMA_MS = 4000;

const avisos: Record<Campo, string> = {
  nombre: "Escribe tu nombre.",
  negocio: "Escribe el nombre de tu negocio.",
  sector: "Elige tu sector.",
  tiempo: "Cuéntanos qué te quita más tiempo.",
};

function revisar(r: Respuestas): Errores {
  const errores: Errores = {};
  for (const campo of campos) if (!r[campo].trim()) errores[campo] = avisos[campo];
  return errores;
}

/** Envía las respuestas. Devuelve los campos rechazados; cualquier otro fallo no bloquea. */
async function enviar(respuestas: Respuestas, trampa: string): Promise<Campo[]> {
  const peticion = fetch("/api/auditoria", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...respuestas, web: trampa }),
    // Si tarda, el visitante sigue adelante y el envío termina por detrás.
    keepalive: true,
  })
    .then(async (respuesta) => {
      if (respuesta.status !== 400) return [];
      const { campos: malos } = (await respuesta.json()) as { campos?: unknown };
      return Array.isArray(malos) ? campos.filter((c) => malos.includes(c)) : [];
    })
    .catch((): Campo[] => []);
  const limite = new Promise<Campo[]>((listo) => setTimeout(() => listo([]), ESPERA_MAXIMA_MS));
  return Promise.race([peticion, limite]);
}

export function Reserva() {
  const [paso, setPaso] = useState<"formulario" | "calendario">("formulario");
  const [respuestas, setRespuestas] = useState<Respuestas>(vacio);
  const [conRespuestas, setConRespuestas] = useState(false);
  const [errores, setErrores] = useState<Errores>({});
  const [enviando, setEnviando] = useState(false);
  const formulario = useRef<HTMLFormElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const primeraVez = useRef(true);

  // Al cambiar de paso, el foco va a su título: el lector de pantalla lo lee.
  useEffect(() => {
    if (primeraVez.current) {
      primeraVez.current = false;
      return;
    }
    titulo.current?.focus({ preventScroll: true });
    titulo.current?.scrollIntoView({ block: "start" });
  }, [paso]);

  const cambiar = (campo: Campo, valor: string) => {
    setRespuestas((r) => ({ ...r, [campo]: valor }));
    if (errores[campo]) setErrores((e) => ({ ...e, [campo]: undefined }));
  };

  const mostrarErrores = (nuevos: Errores) => {
    setErrores(nuevos);
    const primero = campos.find((c) => nuevos[c]);
    if (primero) formulario.current?.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus();
  };

  async function alEnviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (enviando) return;
    const nuevos = revisar(respuestas);
    if (Object.keys(nuevos).length) return mostrarErrores(nuevos);
    const trampa = String(new FormData(e.currentTarget).get("web") ?? "");
    setEnviando(true);
    const rechazados = await enviar(respuestas, trampa);
    setEnviando(false);
    if (rechazados.length) {
      return mostrarErrores(Object.fromEntries(rechazados.map((c) => [c, `Revisa este campo. ${avisos[c]}`])));
    }
    setConRespuestas(true);
    setPaso("calendario");
  }

  const irDirecto = () => {
    setConRespuestas(false);
    setPaso("calendario");
  };

  if (paso === "calendario") {
    const notas = [
      `Negocio: ${respuestas.negocio.trim()}`,
      `Sector: ${respuestas.sector}`,
      `Qué le quita más tiempo: ${respuestas.tiempo.trim()}`,
    ].join("\n");
    return (
      <div>
        <h2 ref={titulo} tabIndex={-1} className="t-seccion metal scroll-mt-28">
          Elige día y hora
        </h2>
        <p className="mt-3">
          {conRespuestas
            ? "Tus respuestas ya van en la reserva. Solo te falta elegir hora."
            : "Elige el hueco que mejor te venga."}
        </p>
        <button
          type="button"
          onClick={() => setPaso("formulario")}
          className="enlace mt-3 mb-6 inline-flex min-h-11 items-center gap-2"
        >
          <ArrowLeft aria-hidden="true" strokeWidth={1.5} className="size-4" />
          {conRespuestas ? "Cambiar mis respuestas" : "Volver al formulario"}
        </button>
        <Calendario {...(conRespuestas ? { nombre: respuestas.nombre.trim(), notas } : {})} />
      </div>
    );
  }

  const atributos = (campo: Campo, ayuda?: string) => ({
    id: `campo-${campo}`,
    name: campo,
    required: true,
    value: respuestas[campo],
    "aria-invalid": errores[campo] ? true : undefined,
    "aria-describedby": [ayuda, errores[campo] && `error-${campo}`].filter(Boolean).join(" ") || undefined,
    onChange: (e: { target: { value: string } }) => cambiar(campo, e.target.value),
  });

  return (
    <form ref={formulario} onSubmit={alEnviar} noValidate className="tarjeta p-6 md:p-10">
      <h2 ref={titulo} tabIndex={-1} className="t-bloque scroll-mt-28">
        Cuéntanos lo básico
      </h2>
      <p className="mt-2">Cuatro preguntas y eliges hora. Todas son obligatorias.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <Etiqueta campo="nombre">Tu nombre</Etiqueta>
          <input {...atributos("nombre")} maxLength={limites.nombre} autoComplete="given-name" className="campo" />
          <Aviso campo="nombre" texto={errores.nombre} />
        </div>
        <div>
          <Etiqueta campo="negocio">Tu negocio</Etiqueta>
          <input {...atributos("negocio")} maxLength={limites.negocio} autoComplete="organization" className="campo" />
          <Aviso campo="negocio" texto={errores.negocio} />
        </div>
        <div className="sm:col-span-2">
          <Etiqueta campo="sector">Sector</Etiqueta>
          <div className="relative">
            <select {...atributos("sector")} className="campo appearance-none pr-12">
              <option value="" disabled>
                Elige una opción
              </option>
              {sectores.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.5}
              className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-plata"
            />
          </div>
          <Aviso campo="sector" texto={errores.sector} />
        </div>
        <div className="sm:col-span-2">
          <Etiqueta campo="tiempo">¿Qué te quita más tiempo?</Etiqueta>
          <textarea
            {...atributos("tiempo", "ayuda-tiempo")}
            maxLength={limites.tiempo}
            rows={4}
            className="campo resize-y"
          />
          <p id="ayuda-tiempo" className="mt-2 text-sm">
            Por ejemplo: pasar facturas a mano, contestar mensajes, hacer presupuestos…
          </p>
          <Aviso campo="tiempo" texto={errores.tiempo} />
        </div>
      </div>

      {/* Campo trampa para bots: fuera de la vista, del teclado y de los lectores de pantalla. */}
      <div aria-hidden="true" className="absolute top-0 -left-[9999px] size-px overflow-hidden">
        <label htmlFor="campo-web">No rellenes este campo</label>
        <input id="campo-web" name="web" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-8 flex flex-col items-start gap-4">
        <button type="submit" aria-disabled={enviando} data-iman="" className="boton boton-principal w-full sm:w-auto">
          {enviando ? "Un momento…" : "Continuar y elegir hora"}
          <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-5" />
        </button>
        <p className="text-sm">
          Usamos tus respuestas solo para preparar la auditoría.{" "}
          <Link href="/privacidad" className="enlace">
            Política de privacidad
          </Link>
        </p>
        <button type="button" onClick={irDirecto} className="enlace min-h-11">
          Ir directo al calendario
        </button>
      </div>
      <p role="status" className="sr-only">
        {enviando ? "Guardando tus respuestas" : ""}
      </p>
    </form>
  );
}

function Etiqueta({ campo, children }: { campo: Campo; children: string }) {
  return (
    <label htmlFor={`campo-${campo}`} className="mb-2 block font-medium text-plata">
      {children}
    </label>
  );
}

function Aviso({ campo, texto }: { campo: Campo; texto?: string }) {
  if (!texto) return null;
  return (
    <p id={`error-${campo}`} className="mt-2 flex items-start gap-2 text-[0.95rem] text-blanco">
      <CircleAlert aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-5 shrink-0" />
      {texto}
    </p>
  );
}
