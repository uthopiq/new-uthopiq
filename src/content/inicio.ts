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

export const soluciones = {
  titulo: "¿Te suena? Tiene solución",
  cierre: "¿Y a ti, qué te quita tiempo?",
  cierreTexto: "Cuéntanos el problema de tu negocio y te decimos gratis cómo lo resolveríamos.",
};

export const pasosTrabajo = [
  { titulo: "Auditoría gratis", texto: "30 minutos, sin compromiso." },
  { titulo: "Propuesta", texto: "Te decimos qué, cuándo y cuánto. Si te encaja, pagas la primera parte." },
  { titulo: "Lo construimos", texto: "Te lo vamos enseñando y lo ajustamos contigo." },
  { titulo: "Entrega", texto: "Lo revisamos juntos y pagas el resto." },
];

export const preguntas = [
  {
    pregunta: "¿Necesito saber de tecnología?",
    respuesta: "No. Nosotros lo montamos todo y te enseñamos a usarlo en 30 minutos.",
  },
  {
    pregunta: "¿Cuánto se tarda?",
    respuesta:
      "Las webs, 7 días laborables. Las automatizaciones, apps y asistentes dependen de cada caso: te lo decimos en la auditoría.",
  },
  {
    pregunta: "¿Y si no me convence el resultado?",
    respuesta:
      "Lo vamos ajustando contigo mientras lo creamos y no damos ningún paso importante sin tu consentimiento. Si al terminar aún hay algo que no te convence, hacemos una última reunión para ajustar los detalles que falten antes de la entrega y del último pago.",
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
