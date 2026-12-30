import "server-only";
import nodemailer from "nodemailer";
import { sitio } from "@/config/sitio";
import type { RespuestasAuditoria } from "./validacion";

const TIEMPO_MAXIMO_MS = 8000;

export class FaltaConfiguracion extends Error {}

const escapar = (texto: string) =>
  texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const unaLinea = (texto: string) => texto.replace(/[\r\n\u2028\u2029]+/g, " ");

function componerEmail(r: RespuestasAuditoria) {
  const filas: [string, string][] = [
    ["Nombre", r.nombre],
    ["Negocio", r.negocio],
    ["Sector", r.sector],
    ["¿Qué le quita más tiempo?", r.tiempo],
  ];
  const nota = "El email de contacto llegará con la reserva de Cal.com, si la completa.";
  return {
    subject: unaLinea(`Auditoría gratis: ${r.nombre} (${r.negocio})`),
    text: [...filas.map(([campo, valor]) => `${campo}:\n${valor}`), nota].join("\n\n"),
    html: `<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"></head>
<body style="margin:0;padding:0;background:#040507;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#040507" style="background:#040507;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;border:1px solid #2a3038;background:#0a0d11;">
<tr><td style="height:2px;background:#d0d4dd;font-size:0;line-height:0;">&nbsp;</td></tr>
<tr><td style="padding:28px 28px 8px;font-family:Arial,sans-serif;font-size:13px;letter-spacing:4px;color:#d0d4dd;">UTHOPIQ</td></tr>
<tr><td style="padding:0 28px 20px;font-family:Arial,sans-serif;font-size:22px;line-height:30px;color:#ffffff;">Nueva solicitud de auditoría gratis</td></tr>
${filas
  .map(
    ([campo, valor]) =>
      `<tr><td style="padding:16px 28px;border-top:1px solid #1c2026;font-family:Arial,sans-serif;"><div style="font-size:13px;line-height:20px;color:#a7aeb9;">${escapar(campo)}</div><div style="font-size:16px;line-height:24px;color:#d0d4dd;">${escapar(valor).replace(/\n/g, "<br>")}</div></td></tr>`,
  )
  .join("\n")}
<tr><td style="padding:20px 28px 28px;border-top:1px solid #1c2026;font-family:Arial,sans-serif;font-size:13px;line-height:20px;color:#a7aeb9;">${escapar(nota)}</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`,
  };
}

export async function enviarEmail(respuestas: RespuestasAuditoria): Promise<void> {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !SMTP_FROM) {
    throw new FaltaConfiguracion("Faltan variables SMTP");
  }
  const seguro = SMTP_SECURE === "true";
  const transporte = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: seguro,
    requireTLS: !seguro,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: TIEMPO_MAXIMO_MS,
  });

  let reloj: NodeJS.Timeout | undefined;
  try {
    await Promise.race([
      transporte.sendMail({
        from: { name: sitio.nombre, address: SMTP_FROM },
        to: sitio.email,
        ...componerEmail(respuestas),
      }),
      new Promise((_, rechazar) => {
        reloj = setTimeout(() => rechazar(new Error("Tiempo agotado")), TIEMPO_MAXIMO_MS);
      }),
    ]);
  } finally {
    clearTimeout(reloj);
    transporte.close();
  }
}
