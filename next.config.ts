import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { cabecerasSeguridad } from "./src/config/seguridad";
import { redirecciones } from "./src/config/redirecciones";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  headers: async () => [{ source: "/:ruta*", headers: cabecerasSeguridad }],
  redirects: async () => redirecciones,
};

export default createMDX({})(nextConfig);
