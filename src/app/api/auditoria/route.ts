import { enviarEmail, FaltaConfiguracion } from "@/lib/auditoria/email";
import { ipDe, permitirEnvio } from "@/lib/auditoria/limite";
import { esquemaAuditoria } from "@/lib/auditoria/validacion";

export const runtime = "nodejs";

const TAMANO_MAXIMO = 8 * 1024;

const responder = (estado: number, cuerpo: object) =>
  Response.json(cuerpo, { status: estado, headers: { "Cache-Control": "no-store" } });

/** Solo se aceptan envíos hechos desde la propia web. */
function mismoOrigen(peticion: Request) {
  const origen = peticion.headers.get("origin");
  const servidor = peticion.headers.get("x-forwarded-host") ?? peticion.headers.get("host");
  if (!origen || !servidor) return false;
  try {
    return new URL(origen).host === servidor;
  } catch {
    return false;
  }
}

/** Lee el cuerpo contando bytes, sin fiarse de la cabecera Content-Length. */
async function leerCuerpo(peticion: Request): Promise<string | null> {
  if (Number(peticion.headers.get("content-length")) > TAMANO_MAXIMO) return null;
  const lector = peticion.body?.getReader();
  if (!lector) return "";
  const trozos: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await lector.read();
    if (done) break;
    total += value.byteLength;
    if (total > TAMANO_MAXIMO) {
      await lector.cancel();
      return null;
    }
    trozos.push(value);
  }
  return Buffer.concat(trozos).toString("utf8");
}

export async function POST(peticion: Request) {
  if (!mismoOrigen(peticion)) return responder(403, { ok: false });
  if (!peticion.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return responder(415, { ok: false });
  }
  if (!permitirEnvio(ipDe(peticion.headers))) return responder(429, { ok: false });

  const cuerpo = await leerCuerpo(peticion);
  if (cuerpo === null) return responder(413, { ok: false });

  let datos: unknown;
  try {
    datos = JSON.parse(cuerpo);
  } catch {
    return responder(400, { ok: false });
  }
  if (typeof datos !== "object" || datos === null || Array.isArray(datos)) {
    return responder(400, { ok: false });
  }

  // Campo trampa: si un bot lo rellena, se le dice que todo ha ido bien y no se envía nada.
  const { web: trampa, ...respuestas } = datos as Record<string, unknown>;
  if (trampa !== undefined && trampa !== "") return responder(200, { ok: true });

  const resultado = esquemaAuditoria.safeParse(respuestas);
  if (!resultado.success) {
    const campos = [...new Set(resultado.error.issues.map((i) => String(i.path[0] ?? "")))].filter(Boolean);
    return responder(400, { ok: false, campos });
  }

  try {
    await enviarEmail(resultado.data);
    return responder(200, { ok: true });
  } catch (error) {
    // En los registros solo va el tipo de fallo, nunca los datos de la persona.
    if (error instanceof FaltaConfiguracion) {
      const aviso = "auditoria: faltan las variables SMTP, no se ha enviado el email (ver .env.example).";
      if (process.env.NODE_ENV === "development") console.warn(aviso);
      else console.error(aviso);
    } else {
      const codigo = (error as { code?: unknown }).code;
      console.error("auditoria: fallo al enviar el email.", typeof codigo === "string" ? codigo : "sin código");
    }
    return responder(502, { ok: false });
  }
}
