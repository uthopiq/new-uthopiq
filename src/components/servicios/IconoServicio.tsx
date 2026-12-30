import { AppWindow, Globe, MessagesSquare, Workflow } from "lucide-react";
import type { SlugServicio } from "@/content/servicios";

const iconos = {
  automatizaciones: Workflow,
  "apps-y-software": AppWindow,
  webs: Globe,
  "asistentes-ia": MessagesSquare,
} satisfies Record<SlugServicio, unknown>;

/** El distintivo de cada servicio, siempre el mismo en toda la web. */
export function IconoServicio({ slug, className = "size-5" }: { slug: SlugServicio; className?: string }) {
  const Icono = iconos[slug];
  return <Icono aria-hidden="true" strokeWidth={1.5} className={`shrink-0 ${className}`} />;
}
