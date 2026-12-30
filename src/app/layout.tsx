import type { Metadata, Viewport } from "next";
import { Inter, Michroma } from "next/font/google";
import type { ReactNode } from "react";
import { Cabecera } from "@/components/global/Cabecera";
import { Fondo } from "@/components/global/Fondo";
import { Hoja } from "@/components/global/Hoja";
import { InicioArriba } from "@/components/global/InicioArriba";
import { Pie } from "@/components/global/Pie";
import { WhatsappFlotante } from "@/components/global/WhatsappFlotante";
import { BotonWhatsapp } from "@/components/ui/Boton";
import { Logo } from "@/components/ui/Logo";
import { sitio } from "@/config/sitio";
import { servicios } from "@/content/servicios";
import "./globals.css";

const titulares = Michroma({ weight: "400", subsets: ["latin"], variable: "--fuente-titular" });
const texto = Inter({ subsets: ["latin"], variable: "--fuente-texto" });

export const metadata: Metadata = {
  metadataBase: new URL(sitio.url),
  title: { default: `${sitio.nombre} | Automatización e IA para empresas en Alicante`, template: `%s | ${sitio.nombre}` },
  description: sitio.descripcion,
  applicationName: sitio.nombre,
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#040507",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function Plantilla({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${titulares.variable} ${texto.variable}`} suppressHydrationWarning>
      <head>
        {/* Con esta marca, los estilos saben que hay JavaScript. Sin él, todo queda visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#contenido"
          className="boton boton-principal fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <Fondo />
        <Hoja />
        <InicioArriba />
        <Cabecera
          logo={<Logo className="w-[7.8rem] sm:w-40" />}
          servicios={servicios.map((s) => ({
            nombre: s.nombre,
            ruta: `/servicios/${s.slug}`,
            detalle: s.tarjeta,
          }))}
          whatsapp={<BotonWhatsapp />}
        />
        {children}
        <Pie />
        <WhatsappFlotante />
      </body>
    </html>
  );
}
