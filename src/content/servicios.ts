export const slugsServicio = [
  "automatizaciones",
  "apps-y-software",
  "webs",
  "asistentes-ia",
] as const;

export type SlugServicio = (typeof slugsServicio)[number];

export type IdEjemplo =
  | "banco"
  | "citas"
  | "panel"
  | "equipo"
  | "reservas"
  | "consultas"
  | "whatsapp"
  | "interno";

export interface Ejemplo {
  /** Elige el dibujo animado: ver src/components/servicios/Ilustracion.tsx */
  id: IdEjemplo;
  titulo: string;
  sector: string;
  que: string;
  antes: string;
  ahora: string;
  /** Cálculo orientativo con las cifras a la vista. No son datos de clientes. */
  cuenta: string;
}

export interface Servicio {
  slug: SlugServicio;
  nombre: string;
  tarjeta: string;
  /** Sección de inicio: qué le pasa al cliente y cómo lo resolvemos. */
  problema: string;
  solucion: string;
  titular: string;
  subtitulo: string;
  queEs: string;
  pasos: [string, string, string];
  ejemplos: Ejemplo[];
  seo: { titulo: string; descripcion: string };
}

export const servicios: Servicio[] = [
  {
    slug: "automatizaciones",
    nombre: "Automatizaciones",
    tarjeta: "Las tareas repetitivas se hacen solas.",
    problema: "Pierdes horas en tareas repetitivas",
    solucion: "Conectamos tus programas y el trabajo repetitivo se hace solo.",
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
        id: "banco",
        titulo: "Facturas cruzadas con el banco",
        sector: "Pymes con muchos cobros y pagos",
        que: "Cada factura se empareja sola con su movimiento del banco.",
        antes: "Repasas el extracto línea a línea.",
        ahora: "Solo miras las que no cuadran.",
        cuenta: "Con 100 facturas al mes y 2 minutos por factura, son más de 3 horas menos al mes.",
      },
      {
        id: "citas",
        titulo: "Recordatorios de citas",
        sector: "Clínicas, peluquerías, academias y talleres",
        que: "Tu cliente recibe un aviso antes de la cita y confirma con un mensaje.",
        antes: "Llamas o escribes a cada cliente, uno a uno.",
        ahora: "El aviso sale solo y ves quién ha confirmado.",
        cuenta: "Con 15 citas al día y 2 minutos por aviso, es media hora menos cada día.",
      },
    ],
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
    problema: "Tus datos están en mil sitios",
    solucion: "Creamos una app a tu medida que lo reúne todo en un solo sitio.",
    titular: "La herramienta exacta que tu negocio necesita",
    subtitulo: "Apps y paneles hechos a medida, sin pagar por funciones que no usas.",
    queEs: "Es un software creado solo para tu negocio, con lo que necesitas y nada más.",
    pasos: ["Tus datos, repartidos", "Una app hecha a medida", "Todo en un solo sitio"],
    ejemplos: [
      {
        id: "panel",
        titulo: "Panel con todos tus datos",
        sector: "Cualquier negocio que use varios programas",
        que: "Ventas, facturas, citas y stock juntos en una sola pantalla.",
        antes: "Abres cuatro programas para saber cómo vas.",
        ahora: "Lo ves todo de un vistazo.",
        cuenta: "Si juntar los datos te lleva 10 minutos al día, son más de 3 horas menos al mes.",
      },
      {
        id: "equipo",
        titulo: "App interna para tu equipo",
        sector: "Talleres, obras, almacenes y equipos de trabajo",
        que: "Pedidos, tareas y turnos en una app que todos llevan en el móvil.",
        antes: "Papeles, llamadas y mensajes que se pierden.",
        ahora: "Cada uno sabe qué le toca y qué está hecho.",
        cuenta: "Con 5 personas y 10 minutos al día cada una, son más de 4 horas menos a la semana.",
      },
    ],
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
    problema: "Tu web no te trae clientes",
    solucion: "Hacemos webs rápidas y claras, pensadas para que te contacten.",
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
        id: "reservas",
        titulo: "Web con reservas",
        sector: "Peluquerías, clínicas, restaurantes y servicios",
        que: "Tus clientes eligen día y hora desde el móvil.",
        antes: "Coges cada cita por teléfono.",
        ahora: "Las reservas entran solas, también de noche.",
        cuenta: "Con 10 reservas al día y 3 minutos por llamada, es media hora menos al teléfono cada día.",
      },
      {
        id: "consultas",
        titulo: "Web que trae consultas",
        sector: "Pymes y negocios locales",
        que: "Quien te busca entiende qué haces y te escribe en segundos.",
        antes: "Explicas lo mismo en cada llamada.",
        ahora: "Te escriben sabiendo ya lo que ofreces.",
        cuenta: "Con 5 llamadas al día de 4 minutos, son 20 minutos menos cada día.",
      },
    ],
    seo: {
      titulo: "Diseño web para negocios en Alicante",
      descripcion:
        "Webs rápidas y pensadas para el móvil, listas en 7 días laborables y con el mantenimiento resuelto. Pide tu auditoría gratis.",
    },
  },
  {
    slug: "asistentes-ia",
    nombre: "Asistentes con IA",
    tarjeta: "Atienden a tus clientes mientras tú trabajas.",
    problema: "No contestas a tiempo a tus clientes",
    solucion: "Un asistente con IA responde y coge reservas por ti, a cualquier hora.",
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
        id: "whatsapp",
        titulo: "Asistente de WhatsApp",
        sector: "Tiendas, hostelería y servicios",
        que: "Contesta horarios, precios y dudas habituales al momento.",
        antes: "Repites las mismas respuestas todo el día.",
        ahora: "Solo atiendes lo que de verdad te necesita.",
        cuenta: "Con 20 mensajes al día y minuto y medio por respuesta, es media hora menos cada día.",
      },
      {
        id: "interno",
        titulo: "Asistente para tu equipo",
        sector: "Empresas con muchos documentos",
        que: "Tu equipo pregunta y la respuesta sale de vuestros propios documentos.",
        antes: "Buscáis entre carpetas y correos.",
        ahora: "Preguntáis y sale la respuesta, con su documento.",
        cuenta: "Con 4 personas y 10 minutos de búsqueda al día, son más de 3 horas menos a la semana.",
      },
    ],
    seo: {
      titulo: "Asistentes con IA para negocios en Alicante",
      descripcion:
        "Un asistente con IA que responde dudas y coge reservas por WhatsApp o en tu web, a cualquier hora. Pide tu auditoría gratis.",
    },
  },
];

export const buscarServicio = (slug: string) => servicios.find((s) => s.slug === slug);
