import type { Metadata } from "next";
import Link from "next/link";
import { DatosTitular, PaginaLegal } from "@/components/ui/PaginaLegal";
import { datosLegales, enlaceEmail, sitio } from "@/config/sitio";
import { metadatos } from "@/lib/seo";

export const metadata: Metadata = metadatos({
  titulo: "Política de privacidad",
  descripcion: "Qué datos recoge Uthopiq en esta web, para qué los usa, cuánto tiempo los guarda y cómo ejercer tus derechos.",
  ruta: "/privacidad",
});

export default function Privacidad() {
  return (
    <PaginaLegal titulo="Política de privacidad">
      <p>
        Aquí te explicamos qué hacemos con tus datos, de acuerdo con el Reglamento (UE) 2016/679 (RGPD) y la Ley
        Orgánica 3/2018 (LOPDGDD). En resumen: pedimos lo mínimo, lo usamos para atenderte y no vendemos tus datos.
      </p>

      <h2>Responsable del tratamiento</h2>
      <DatosTitular
        datos={[
          ["Nombre comercial", sitio.nombre],
          ["Razón social", datosLegales.razonSocial],
          ["NIF", datosLegales.nif],
          ["Domicilio", datosLegales.domicilio],
          ["Email", sitio.email],
        ]}
      />

      <h2>Qué datos tratamos y para qué</h2>
      <h3>Formulario de auditoría</h3>
      <ul>
        <li>
          <strong>Datos:</strong> tu nombre, tu negocio, tu sector y qué te quita más tiempo.
        </li>
        <li>
          <strong>Finalidad:</strong> preparar la auditoría gratuita que solicitas. Las respuestas nos llegan por
          correo electrónico y se copian en las notas de tu reserva.
        </li>
        <li>
          <strong>Base legal:</strong> aplicar medidas precontractuales a petición tuya (artículo 6.1.b del RGPD).
        </li>
      </ul>
      <h3>Reserva en el calendario</h3>
      <ul>
        <li>
          <strong>Datos:</strong> nombre, email, fecha y hora elegidas y las notas que añadas.
        </li>
        <li>
          <strong>Finalidad:</strong> gestionar la cita y enviarte la confirmación y los cambios.
        </li>
        <li>
          <strong>Base legal:</strong> medidas precontractuales a petición tuya (artículo 6.1.b del RGPD).
        </li>
      </ul>
      <h3>WhatsApp, email y teléfono</h3>
      <ul>
        <li>
          <strong>Datos:</strong> tu número o tu email, tu nombre si lo muestras y lo que nos cuentes.
        </li>
        <li>
          <strong>Finalidad:</strong> responder a tu consulta.
        </li>
        <li>
          <strong>Base legal:</strong> medidas precontractuales si preguntas por un servicio o, en otro caso, nuestro
          interés legítimo en contestarte (artículo 6.1.b y 6.1.f del RGPD).
        </li>
      </ul>
      <h3>Seguridad de la web</h3>
      <ul>
        <li>
          <strong>Datos:</strong> la dirección IP, que se guarda unos minutos en la memoria del servidor al enviar el
          formulario, y los registros técnicos del alojamiento.
        </li>
        <li>
          <strong>Finalidad:</strong> evitar abusos y mantener el servicio.
        </li>
        <li>
          <strong>Base legal:</strong> interés legítimo en proteger la web (artículo 6.1.f del RGPD).
        </li>
      </ul>
      <p>
        Los campos del formulario son obligatorios porque sin ellos no podemos preparar la auditoría. Si prefieres no
        rellenarlo, puedes reservar directamente en el calendario o escribirnos.
      </p>
      <p>
        No usamos tus datos para enviarte publicidad, no elaboramos perfiles y no tomamos decisiones automatizadas
        sobre ti.
      </p>

      <h2>Cuánto tiempo los guardamos</h2>
      <ul>
        <li>
          <strong>Solicitudes y reservas:</strong> hasta 12 meses desde el último contacto si no llegas a contratar.
        </li>
        <li>
          <strong>Clientes:</strong> mientras dure la relación y, después, bloqueados durante los plazos que exija la
          ley.
        </li>
        <li>
          <strong>Dirección IP del formulario:</strong> un máximo aproximado de 10 minutos de uso, en memoria.
        </li>
      </ul>

      <h2>Quién más puede acceder</h2>
      <p>Solo los proveedores que necesitamos para darte el servicio:</p>
      <ul>
        <li>
          <strong>Cal.com, Inc.:</strong> calendario de reservas.
        </li>
        <li>
          <strong>Hostinger:</strong> correo electrónico.
        </li>
        <li>
          <strong>Proveedor de alojamiento:</strong> servidores en los que funciona esta web.
        </li>
        <li>
          <strong>WhatsApp Ireland Limited:</strong> si decides escribirnos por WhatsApp. Trata tus datos también por
          su cuenta, según su propia política.
        </li>
      </ul>
      <p>
        También podemos comunicarlos a la administración o a los juzgados si una ley nos obliga. Fuera de estos casos,
        no los cedemos a nadie.
      </p>
      <p>
        Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, por ejemplo en Estados
        Unidos. En ese caso, la transferencia debe apoyarse en una decisión de adecuación de la Comisión Europea o en
        cláusulas contractuales tipo. Puedes pedirnos más información por email.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedirnos acceder a tus datos, corregirlos, borrarlos, limitar su uso, oponerte a él o llevártelos a otro
        proveedor. Escríbenos a <a href={enlaceEmail}>{sitio.email}</a> indicando qué derecho quieres ejercer. Si
        tenemos dudas sobre tu identidad, te pediremos que la confirmes. Contestamos en el plazo máximo de un mes.
      </p>
      <p>
        Si crees que no hemos atendido bien tu petición, puedes reclamar ante la Agencia Española de Protección de
        Datos (AEPD), en <a href="https://www.aepd.es">www.aepd.es</a> o en la calle Jorge Juan, 6, 28001 Madrid.
      </p>

      <h2>Seguridad</h2>
      <p>
        La conexión con esta web va cifrada, el formulario pide solo lo necesario y limitamos quién puede ver las
        solicitudes. Por favor, no incluyas en el formulario datos delicados, como información de salud.
      </p>

      <h2>Cambios en esta política</h2>
      <p>
        Si cambiamos algo, lo publicaremos aquí con la nueva fecha de revisión. Consulta también nuestra{" "}
        <Link href="/cookies">política de cookies</Link> y el <Link href="/aviso-legal">aviso legal</Link>.
      </p>
    </PaginaLegal>
  );
}
