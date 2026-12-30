import { z } from "zod";
import { limites, sectores } from "@/content/auditoria";

/** Quita los caracteres de control. Solo el campo largo puede tener saltos de línea. */
const limpiar = (texto: string, conSaltos = false) =>
  texto
    .replace(/\r\n?/g, "\n")
    .replace(conSaltos ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F\u2028\u2029]/g, " ")
    .trim();

const campo = (maximo: number, conSaltos = false) =>
  z
    .string()
    .max(maximo * 2)
    .transform((texto) => limpiar(texto, conSaltos))
    .pipe(z.string().min(1).max(maximo));

/** Lo único que acepta la API. Cualquier campo de más hace que se rechace. */
export const esquemaAuditoria = z.strictObject({
  nombre: campo(limites.nombre),
  negocio: campo(limites.negocio),
  sector: z.enum(sectores),
  tiempo: campo(limites.tiempo, true),
});

export type RespuestasAuditoria = z.infer<typeof esquemaAuditoria>;
