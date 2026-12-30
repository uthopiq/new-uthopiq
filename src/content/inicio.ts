export const portada = {
  titulo: "Tu negocio, en piloto automático",
  subtitulo: "Automatizaciones, apps y webs para pymes y negocios locales.",
  nota: "30 minutos, gratis y sin compromiso.",
};

export const chat = {
  etiqueta: "Ejemplo de asistente con IA",
  hora: "22:47",
  mensajes: [
    { de: "cliente", texto: "Hola, ¿tenéis hueco mañana?" },
    { de: "asistente", texto: "¡Hola! Sí: a las 10:30 o a las 17:00. ¿Cuál te va mejor?" },
    { de: "cliente", texto: "A las 17:00, perfecto" },
    { de: "asistente", texto: "Reservado. Mañana te lo recuerdo." },
  ],
  avisos: ["Cita guardada en tu agenda", "Recordatorio programado"],
} as const;

export const problemas = [
  { tipo: "facturas", texto: "Pierdes horas en tareas repetitivas" },
  { tipo: "mensajes", texto: "No contestas a tiempo a tus clientes" },
  { tipo: "hojas", texto: "Tus datos están en mil sitios" },
  { tipo: "web", texto: "Tu web no te trae clientes" },
] as const;

export const pasosTrabajo = [
  { titulo: "Auditoría gratis", texto: "30 minutos, sin compromiso." },
  { titulo: "Propuesta", texto: "Te decimos qué, cuándo y cuánto." },
  { titulo: "Lo construimos", texto: "Tú solo nos das la información." },
  { titulo: "Pagas cuando te convence", texto: "Solo si apruebas el resultado." },
];

export const preguntas = [
  {
    pregunta: "¿Cuánto cuesta?",
    respuesta:
      "Las webs, desde 29,99 €/mes con hosting y mantenimiento. En automatizaciones, apps y asistentes te damos un precio orientativo en la auditoría.",
  },
  {
    pregunta: "¿Necesito saber de tecnología?",
    respuesta: "No. Nosotros lo montamos todo y te enseñamos a usarlo en 30 minutos.",
  },
  {
    pregunta: "¿Cuánto se tarda?",
    respuesta:
      "Automatizaciones: 2-4 semanas. Webs: 7 días laborables. Apps y asistentes: te lo confirmamos en la auditoría.",
  },
  {
    pregunta: "¿Y si no me convence el resultado?",
    respuesta:
      "Solo pagas cuando apruebas el resultado. Si algo no te convence, lo ajustamos contigo.",
  },
  {
    pregunta: "¿Funciona con los programas que ya uso?",
    respuesta:
      "Casi siempre. Conectamos con Gmail, WhatsApp, Notion, Shopify, Stripe y muchos más; en la auditoría lo comprobamos con los tuyos.",
  },
  {
    pregunta: "¿Qué pasa en la auditoría gratis?",
    respuesta:
      "Hablamos 30 minutos de tu negocio. Te decimos qué podrías automatizar, cuánto tiempo ahorrarías y un precio orientativo.",
  },
];

export const llamadaFinal = "¿Qué podrías automatizar tú? Te lo decimos gratis en 30 minutos.";
