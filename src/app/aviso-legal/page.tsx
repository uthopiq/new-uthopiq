import type { Metadata } from "next";
import Link from "next/link";
import { DatosTitular, PaginaLegal } from "@/components/ui/PaginaLegal";
import { datosLegales, sitio } from "@/config/sitio";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  titulo: "Aviso legal",
  descripcion: "Quién está detrás de uthopiq.com y en qué condiciones se puede usar esta web.",
  ruta: "/aviso-legal",
});

export default function AvisoLegal() {
  return (
    <PaginaLegal titulo="Aviso legal">
      <h2>Quién es el titular de esta web</h2>
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de
        comercio electrónico (LSSI-CE), estos son los datos del titular de {sitio.url.replace("https://", "")}:
      </p>
      <DatosTitular
        datos={[
          ["Nombre comercial", sitio.nombre],
          ["Razón social", datosLegales.razonSocial],
          ["NIF", datosLegales.nif],
          ["Domicilio", datosLegales.domicilio],
          ["Email", sitio.email],
          ["Teléfono", sitio.telefono],
        ]}
      />

      <h2>Para qué sirve esta web</h2>
      <p>
        Informa sobre los servicios de {sitio.nombre} (automatizaciones, apps y software, webs y asistentes con IA),
        publica artículos y permite reservar una auditoría gratuita. Navegar por ella es gratis y no exige
        registrarse.
      </p>

      <h2>Condiciones de uso</h2>
      <p>Al usar esta web te comprometes a hacerlo de forma lícita. En concreto, no está permitido:</p>
      <ul>
        <li>Enviar datos falsos o de otra persona sin su permiso.</li>
        <li>Intentar acceder a partes restringidas, saturar el servicio o introducir programas dañinos.</li>
        <li>Usar medios automáticos para enviar formularios de forma masiva.</li>
      </ul>

      <h2>Precios e información comercial</h2>
      <p>
        Los plazos y los cálculos de ahorro que se muestran son orientativos. Las condiciones definitivas de cada servicio son las
        que figuran en la propuesta que se envía y se acepta por escrito. La auditoría gratuita no obliga a
        contratar.
      </p>

      <h2>Propiedad intelectual e industrial</h2>
      <p>
        Los textos, el diseño, las ilustraciones, el código y la marca {sitio.nombre} pertenecen al titular o se usan
        con autorización. Puedes enlazar esta web y citar fragmentos indicando la fuente. Para cualquier otro uso
        necesitas permiso por escrito.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        Trabajamos para que la información sea correcta y la web esté disponible, pero no podemos garantizar que no
        haya errores o interrupciones. Los artículos del blog son informativos y no sustituyen el consejo de un
        profesional para tu caso.
      </p>
      <p>
        Esta web enlaza a servicios de terceros, como Cal.com, WhatsApp, Instagram o LinkedIn. Cada uno tiene sus
        propias condiciones y no respondemos de su contenido.
      </p>

      <h2>Protección de datos y cookies</h2>
      <p>
        Puedes consultar cómo tratamos tus datos en la <Link href="/privacidad">política de privacidad</Link> y qué
        ocurre con las cookies en la <Link href="/cookies">política de cookies</Link>.
      </p>

      <h2>Ley aplicable</h2>
      <p>
        Este aviso se rige por la ley española. Si eres consumidor, los conflictos se resolverán en los juzgados de
        tu domicilio. En los demás casos, serán competentes los juzgados y tribunales de {sitio.ciudad}, salvo que la
        ley disponga otra cosa.
      </p>
    </PaginaLegal>
  );
}
