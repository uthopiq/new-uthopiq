/** Convierte un título en un identificador para enlaces: "Qué es" → "que-es". */
export const hacerId = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const formatoFecha = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const formatoCorto = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const fechaCorta = (fecha: string) => formatoCorto.format(new Date(fecha));
export const fechaLarga = (fecha: string) => formatoFecha.format(new Date(fecha));
