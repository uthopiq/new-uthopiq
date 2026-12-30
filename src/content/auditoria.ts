export const sectores = [
  "Comercio o tienda",
  "Hostelería y restauración",
  "Salud y bienestar",
  "Belleza y estética",
  "Gestoría, asesoría o servicios profesionales",
  "Construcción e industria",
  "Educación y formación",
  "Otro",
] as const;

export const limites = { nombre: 80, negocio: 100, tiempo: 500 } as const;

export const auditoria = {
  titular: "Descubre qué puedes automatizar en tu negocio",
  subtitulo: "30 minutos, gratis y sin compromiso.",
  teLlevas: [
    { titulo: "Qué puedes automatizar", texto: "Las tareas que hoy te quitan tiempo." },
    { titulo: "Cuánto tiempo ahorrarías", texto: "Una estimación realista para tu negocio." },
    { titulo: "Un plan con precio orientativo", texto: "Para que decidas con calma." },
  ],
};
