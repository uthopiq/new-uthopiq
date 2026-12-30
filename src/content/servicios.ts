export const slugsServicio = [
  "automatizaciones",
  "apps-y-software",
  "webs",
  "asistentes-ia",
] as const;

export type SlugServicio = (typeof slugsServicio)[number];

interface Ejemplo {
  titulo: string;
  sector: string;
  que: string;
  gana: string;
}

export interface Servicio {
  slug: SlugServicio;
  nombre: string;
  tarjeta: string;
  titular: string;
  subtitulo: string;
  queEs: string;
  pasos: [string, string, string];
  ejemplos: Ejemplo[];
  incluye: string[];
  plazo: string;
  precio?: string;
  seo: { titulo: string; descripcion: string };
}

export const servicios: Servicio[] = [
  {
    slug: "automatizaciones",
    nombre: "Automatizaciones",
    tarjeta: "Las tareas repetitivas se hacen solas.",
    titular: "Deja de hacer a mano lo que puede hacerse solo",
    subtitulo: "Conectamos tus programas para que el trabajo repetitivo se haga solo.",
    queEs: "Una automatización conecta tus programas y hace por ti las tareas que repites cada día.",
    pasos: [
      "Llega una factura por email",
      "Se guarda sola en su carpeta",
      "Tú no pierdes ni un minuto",
    ],
    ejemplos: [
      {
        titulo: "Facturas que se guardan solas",
        sector: "Gestorías y autónomos",
        que: "Cada factura que llega por email va sola a su carpeta.",
        gana: "Dejas de archivar a mano.",
      },
      {
        titulo: "Facturas cruzadas con el banco",
        sector: "Pymes con muchos cobros y pagos",
        que: "Comparamos tus facturas con los movimientos del banco.",
        gana: "Ves qué está pagado sin revisar línea a línea.",
      },
      {
        titulo: "Recordatorios de citas y cobros",
        sector: "Clínicas, academias y servicios",
        que: "Se envía un aviso antes de la cita o del vencimiento.",
        gana: "Menos plantones y menos cobros olvidados.",
      },
      {
        titulo: "Respuestas en WhatsApp y email",
        sector: "Cualquier negocio con clientes",
        que: "Las preguntas habituales se contestan al momento.",
        gana: "Respondes a tiempo sin estar pegado al móvil.",
      },
    ],
    incluye: [
      "Revisión de tus procesos",
      "Montaje con los programas que ya usas",
      "Pruebas antes de activarlo",
      "Te enseñamos a usarlo en 30 minutos",
    ],
    plazo: "2-4 semanas.",
    seo: {
      titulo: "Automatización para empresas en Alicante",
      descripcion:
        "Automatizamos facturas, recordatorios, mensajes y tareas repetitivas de tu pyme con los programas que ya usas. Auditoría gratis de 30 minutos.",
    },
  },
  {
    slug: "apps-y-software",
    nombre: "Apps y software",
    tarjeta: "Software hecho a medida de cómo trabajas.",
    titular: "La herramienta exacta que tu negocio necesita",
    subtitulo: "Apps y paneles hechos a medida, sin pagar por funciones que no usas.",
    queEs: "Es un software creado solo para tu negocio, con lo que necesitas y nada más.",
    pasos: ["Tus datos, repartidos", "Una app hecha a medida", "Todo en un solo sitio"],
    ejemplos: [
      {
        titulo: "App de gestión financiera",
        sector: "Fábricas y pymes",
        que: "Facturas y movimientos del banco juntos.",
        gana: "Sabes cómo va tu dinero de un vistazo.",
      },
      {
        titulo: "Panel con todos tus datos",
        sector: "Cualquier negocio",
        que: "Reúne los datos de tus programas en un único panel.",
        gana: "Dejas de saltar de herramienta en herramienta.",
      },
      {
        titulo: "App interna para tu equipo",
        sector: "Equipos de trabajo",
        que: "Organiza pedidos, tareas o turnos.",
        gana: "Menos mensajes y menos errores.",
      },
      {
        titulo: "Buscador de productos",
        sector: "Tiendas con mucho catálogo",
        que: "Tus clientes encuentran el producto en segundos.",
        gana: "Más ventas y menos consultas.",
      },
    ],
    incluye: [
      "Diseño pensado para tu forma de trabajar",
      "Desarrollo y pruebas",
      "Conexión con tus programas actuales",
      "Formación para tu equipo",
    ],
    plazo: "Te lo confirmamos en la auditoría.",
    seo: {
      titulo: "Apps y software a medida en Alicante",
      descripcion:
        "Creamos apps y paneles a medida para pymes: tus facturas, pedidos y datos en un solo sitio. Cuéntanos tu caso en una auditoría gratis.",
    },
  },
  {
    slug: "webs",
    nombre: "Webs",
    tarjeta: "Una web rápida que consigue contactos.",
    titular: "Una web que trae clientes, no solo que queda bonita",
    subtitulo: "Webs rápidas, pensadas para el móvil y para que te contacten.",
    queEs: "Tu escaparate en internet: claro, rápido y hecho para convertir visitas en clientes.",
    pasos: [
      "Te encuentran en Google o Instagram",
      "Entienden qué ofreces en segundos",
      "Te escriben o reservan",
    ],
    ejemplos: [
      {
        titulo: "Web corporativa",
        sector: "Pymes y negocios locales",
        que: "Tu empresa, tus servicios y tu contacto en un sitio claro.",
        gana: "Más confianza y más consultas.",
      },
      {
        titulo: "Tienda online",
        sector: "Comercios y marcas",
        que: "Vendes por internet con pago seguro.",
        gana: "Tu tienda abierta las 24 horas.",
      },
      {
        titulo: "Página de reservas o citas",
        sector: "Peluquerías, clínicas y servicios",
        que: "Tus clientes reservan solos desde el móvil.",
        gana: "Menos llamadas y una agenda más llena.",
      },
      {
        titulo: "Landing para una campaña",
        sector: "Negocios que hacen anuncios",
        que: "Una página única para tu anuncio u oferta.",
        gana: "Más contactos por cada euro de publicidad.",
      },
    ],
    incluye: [
      "Diseño profesional adaptado a móvil",
      "Hosting rápido y certificado SSL",
      "Mantenimiento técnico mensual",
      "Formulario de contacto",
    ],
    plazo: "7 días laborables.",
    precio: "Desde 29,99 €/mes, con hosting y mantenimiento incluidos. Permanencia de 1 año.",
    seo: {
      titulo: "Diseño web para negocios en Alicante",
      descripcion:
        "Webs rápidas y pensadas para el móvil, listas en 7 días laborables. Desde 29,99 €/mes con hosting y mantenimiento incluidos.",
    },
  },
  {
    slug: "asistentes-ia",
    nombre: "Asistentes con IA",
    tarjeta: "Atienden a tus clientes mientras tú trabajas.",
    titular: "Atiende a tus clientes 24/7 sin estar pendiente del móvil",
    subtitulo: "Un asistente que responde dudas y coge reservas por ti.",
    queEs:
      "Un asistente de inteligencia artificial que habla con tus clientes usando los datos de tu negocio.",
    pasos: [
      "Un cliente te escribe a cualquier hora",
      "El asistente responde al momento",
      "Tú recibes la consulta o la reserva",
    ],
    ejemplos: [
      {
        titulo: "Asistente de WhatsApp",
        sector: "Tiendas y servicios",
        que: "Contesta horarios, precios y preguntas frecuentes.",
        gana: "Dejas de repetir lo mismo cien veces.",
      },
      {
        titulo: "Bot que coge reservas",
        sector: "Restaurantes, peluquerías y clínicas",
        que: "Reserva citas por chat sin que lo atiendas tú.",
        gana: "Agenda llena sin pasar el día al teléfono.",
      },
      {
        titulo: "Asistente interno",
        sector: "Equipos y empresas",
        que: "Tu equipo le pregunta y responde con los datos de tu empresa.",
        gana: "Menos tiempo buscando documentos.",
      },
    ],
    incluye: [
      "Respuestas basadas en tu información",
      "Conexión con WhatsApp o con tu web",
      "Pruebas antes de activarlo",
      "Ajustes después del arranque",
    ],
    plazo: "Te lo confirmamos en la auditoría.",
    seo: {
      titulo: "Asistentes con IA para negocios en Alicante",
      descripcion:
        "Un asistente con IA que responde dudas y coge reservas por WhatsApp o en tu web, a cualquier hora. Pide tu auditoría gratis.",
    },
  },
];

export const buscarServicio = (slug: string) => servicios.find((s) => s.slug === slug);
