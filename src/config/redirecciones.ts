import type { Redirect } from "next/dist/lib/load-custom-routes";

/** Artículos de la web anterior que aún no se han pasado, agrupados por su categoría. */
const articulosAntiguos: Record<string, string[]> = {
  automatizacion: [
    "5-procesos-automatizar-hoy",
    "automatizacion-email-marketing",
    "automatizacion-rrhh",
    "zapier-make-comparativa",
    "automatizacion-finanzas",
    "onboarding-clientes-automatico",
    "5-automatizaciones-para-ahorrar-tiempo",
    "automatizar-whatsapp-business",
    "automatizar-gestion-citas",
  ],
  "desarrollo-web": [
    "web-orientada-conversion",
    "tendencias-diseno-web-2026",
    "velocidad-carga-impacto-ventas",
    "ux-ui-diferencias",
    "seguridad-web-basica",
    "diseno-mobile-first",
    "accesibilidad-web-a11y",
    "futuro-desarrollo-web-nocode",
    "senales-de-que-tu-web-necesita-un-rediseno",
    "por-que-mi-web-carga-lenta",
  ],
  "inteligencia-artificial": [
    "ia-generativa-creacion-contenido",
    "chatbots-vs-formularios",
    "analitica-predictiva-ia",
    "ia-en-ecommerce",
    "prompt-engineering-basico",
    "ia-en-ciberseguridad",
  ],
  seo: [
    "seo-local-estrategia-2026",
    "auditoria-seo-paso-a-paso",
    "seo-para-ecommerce",
    "link-building-etico",
    "core-web-vitals",
    "seo-para-youtube",
    "busqueda-por-voz-seo",
    "seo-local-para-pymes",
  ],
};

const IDIOMA = ":idioma(es|en|it|fr)";

const temporal = (source: string, destination: string): Redirect => ({
  source,
  destination,
  permanent: false,
});
const permanente = (source: string, destination: string): Redirect => ({
  source,
  destination,
  permanent: true,
});

/** El orden importa: gana la primera que coincide. */
export const redirecciones: Redirect[] = [
  // Para recuperar un artículo antiguo, crea su .mdx y bórralo de la lista de arriba.
  ...Object.entries(articulosAntiguos).flatMap(([categoria, slugs]) => {
    const lista = `:slug(${slugs.join("|")})`;
    return [
      temporal(`/es/blog/${lista}`, `/blog/categoria/${categoria}`),
      temporal(`/blog/${lista}`, `/blog/categoria/${categoria}`),
    ];
  }),
  permanente("/es/blog", "/blog"),
  permanente("/es/blog/:slug", "/blog/:slug"),
  permanente("/:idioma(en|it|fr)/blog/:resto*", "/blog"),
  permanente(`/${IDIOMA}/legal/:pagina(aviso-legal|privacidad|cookies)`, "/:pagina"),
  permanente("/onboarding", "/auditoria-gratis"),
  permanente("/personaliza-tu-plan", "/auditoria-gratis"),
  permanente(`/${IDIOMA}/:pagina(onboarding|gracias)`, "/auditoria-gratis"),
  permanente(`/${IDIOMA}/clientes`, "/proyectos"),
  permanente(`/${IDIOMA}/saas/:resto*`, "/"),
  permanente(`/${IDIOMA}`, "/"),
  temporal("/servicios", "/#servicios"),
];
