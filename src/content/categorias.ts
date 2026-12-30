export const categorias = [
  {
    slug: "automatizacion",
    nombre: "Automatización",
    descripcion: "Cómo quitarte de encima las tareas repetitivas de tu negocio.",
  },
  {
    slug: "inteligencia-artificial",
    nombre: "Inteligencia Artificial",
    descripcion: "Qué puede hacer hoy la IA por un negocio pequeño, y qué no.",
  },
  {
    slug: "desarrollo-web",
    nombre: "Desarrollo Web",
    descripcion: "Webs y apps que ayudan a vender y a trabajar mejor.",
  },
  {
    slug: "seo",
    nombre: "SEO",
    descripcion: "Para que tus clientes te encuentren en Google.",
  },
] as const;

export const nombresCategoria = categorias.map((c) => c.nombre) as [
  "Automatización",
  "Inteligencia Artificial",
  "Desarrollo Web",
  "SEO",
];

export const buscarCategoria = (slug: string) => categorias.find((c) => c.slug === slug);
export const slugCategoria = (nombre: string) =>
  categorias.find((c) => c.nombre === nombre)?.slug ?? "automatizacion";
