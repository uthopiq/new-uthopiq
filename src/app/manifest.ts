import type { MetadataRoute } from "next";
import { sitio } from "@/config/sitio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: sitio.nombre,
    short_name: sitio.nombre,
    description: sitio.descripcion,
    lang: "es",
    start_url: "/",
    display: "browser",
    background_color: "#040507",
    theme_color: "#040507",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
