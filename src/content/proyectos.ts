import type { SlugServicio } from "./servicios";

export interface Proyecto {
  slug: "app-gestion-financiera" | "archivo-automatico-facturas" | "panel-de-gestion";
  titulo: string;
  cliente: string;
  servicio: SlugServicio;
  demo?: boolean;
  problema: string;
  solucion: string;
  resultado: string;
  /** Explica el esquema animado a quien no puede verlo. */
  esquema: string;
}

/**
 * Para añadir capturas, deja las imágenes en public/proyectos/{slug}/
 * (1.webp, 2.webp…). Aparecen solas en la ficha y en la tarjeta.
 */
export const proyectos: Proyecto[] = [
  {
    slug: "app-gestion-financiera",
    titulo: "App de gestión financiera",
    cliente: "Fábrica de muebles",
    servicio: "apps-y-software",
    problema: "Las facturas y los movimientos del banco estaban en sitios distintos.",
    solucion:
      "Creamos una app a medida que reúne las facturas y los movimientos del banco en un solo lugar.",
    resultado: "Facturas y bancos juntos, en una sola app.",
    esquema: "Esquema: las facturas y los movimientos del banco llegan a una misma app.",
  },
  {
    slug: "archivo-automatico-facturas",
    titulo: "Archivo automático de facturas",
    cliente: "Gestoría",
    servicio: "automatizaciones",
    problema: "Había que descargar y archivar a mano cada factura que llegaba por email.",
    solucion: "Montamos un flujo que recoge cada factura del email y la guarda en su carpeta.",
    resultado: "Cada factura que llega por email se guarda sola.",
    esquema: "Esquema: una factura sale del email y se guarda en la carpeta que le toca.",
  },
  {
    slug: "panel-de-gestion",
    titulo: "Panel de gestión para agencias",
    cliente: "Proyecto propio",
    servicio: "apps-y-software",
    demo: true,
    problema: "Llevar clientes, proyectos y facturas en programas distintos.",
    solucion: "Un panel único con clientes, proyectos, facturas y calendario en un solo sitio.",
    resultado: "Clientes, proyectos y facturas en un único panel.",
    esquema: "Esquema: clientes, proyectos, facturas y calendario dentro de un mismo panel.",
  },
];

export const buscarProyecto = (slug: string) => proyectos.find((p) => p.slug === slug);
