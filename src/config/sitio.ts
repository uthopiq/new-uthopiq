/** Datos de la empresa y de contacto. Es el único sitio donde se cambian. */
export const sitio = {
  nombre: "Uthopiq",
  url: "https://uthopiq.com",
  descripcion:
    "Automatizaciones, apps, webs y asistentes con IA para pymes y negocios locales de Alicante y toda España.",
  email: "contacto@uthopiq.com",
  telefono: "+34 625 045 904",
  whatsapp: "34625045904",
  mensajeWhatsapp: "Hola, quiero reservar mi auditoría gratis con Uthopiq.",
  instagram: "https://www.instagram.com/uthopiq/",
  linkedin: "https://www.linkedin.com/company/uthopiq-agencia-ia-desarrollo-web/",
  cal: "uthopiq-s.l-leshxh/calendario-uthopiq",
  ciudad: "Alicante",
  region: "Comunitat Valenciana",
  pais: "España",
} as const;

/**
 * Datos legales obligatorios. Mientras estén vacíos, en desarrollo se ve
 * [PENDIENTE] y en producción la línea no aparece.
 */
export const datosLegales = {
  razonSocial: "",
  nif: "",
  domicilio: "",
  /** Fecha de la última revisión de los textos legales (AAAA-MM-DD). */
  revision: "2026-12-29",
};

export const enlaceWhatsapp = `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(sitio.mensajeWhatsapp)}`;
export const enlaceTelefono = `tel:${sitio.telefono.replaceAll(" ", "")}`;
export const enlaceEmail = `mailto:${sitio.email}`;
