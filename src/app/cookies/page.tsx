import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLegal } from "@/components/ui/PaginaLegal";
import { enlaceEmail, sitio } from "@/config/sitio";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  titulo: "Política de cookies",
  descripcion: "Esta web no usa cookies propias ni de publicidad. Te contamos qué ocurre al abrir el calendario de reservas.",
  ruta: "/cookies",
});

export default function Cookies() {
  return (
    <PaginaLegal titulo="Política de cookies">
      <p>
        Una cookie es un pequeño archivo que una web guarda en tu navegador para recordar algo de tu visita. Aquí te
        contamos cuáles hay en esta.
      </p>

      <h2>Esta web no usa cookies propias</h2>
      <p>
        No guardamos cookies, no usamos herramientas de analítica y no hay rastreadores de publicidad. Por eso no
        ves un aviso de cookies al entrar.
      </p>

      <h2>El calendario de reservas</h2>
      <p>
        Para elegir hora usamos Cal.com, un servicio externo. El calendario no se carga al entrar en la web: solo
        cuando pulsas «Continuar y elegir hora» o «Ir directo al calendario».
      </p>
      <p>
        En ese momento, Cal.com puede guardar sus propias cookies para que el calendario funcione y sea seguro. Las
        gestiona Cal.com, y puedes consultar los detalles en su{" "}
        <a href="https://cal.com/privacy">política de privacidad</a>. Si prefieres evitarlas, resérvanos hora por
        WhatsApp, teléfono o email.
      </p>

      <h2>Enlaces a otras webs</h2>
      <p>
        Los enlaces a WhatsApp, Instagram, LinkedIn o X te llevan a servicios que tienen sus propias cookies. No se
        carga nada de ellos hasta que pulsas el enlace.
      </p>

      <h2>Cómo borrar o bloquear cookies</h2>
      <p>
        Desde los ajustes de tu navegador puedes ver, borrar y bloquear las cookies de cualquier web. Busca el apartado
        «Privacidad» o «Cookies». Si bloqueas las de terceros, es posible que el calendario no se muestre; en ese caso,
        usa el enlace para abrirlo en otra pestaña.
      </p>

      <h2>Si esto cambia</h2>
      <p>
        Si algún día añadimos analítica u otras cookies que no sean imprescindibles, te pediremos permiso antes de
        activarlas y actualizaremos esta página. Para cualquier duda, escribe a <a href={enlaceEmail}>{sitio.email}</a>{" "}
        o consulta la <Link href="/privacidad">política de privacidad</Link>.
      </p>
    </PaginaLegal>
  );
}
