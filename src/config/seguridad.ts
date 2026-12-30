const desarrollo = process.env.NODE_ENV === "development";

/**
 * Política de contenido. 'unsafe-inline' en los scripts es la concesión para que
 * las páginas sean estáticas: Next inserta en cada una un pequeño script propio, y
 * autorizarlos uno a uno obligaría a generar cada visita en el servidor.
 */
const politica = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${desarrollo ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self'",
  `connect-src 'self'${desarrollo ? " ws:" : ""}`,
  "frame-src https://cal.com https://*.cal.com",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

export const cabecerasSeguridad = [
  { key: "Content-Security-Policy", value: politica },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  ...(desarrollo
    ? []
    : [{ key: "Strict-Transport-Security", value: "max-age=63072000" }]),
];
