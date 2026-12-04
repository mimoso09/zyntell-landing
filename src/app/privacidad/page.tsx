import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import MarcaZyntell from "@/components/MarcaZyntell";
import Footer from "@/components/Footer";

// ─── DATOS DEL RESPONSABLE ───────────────────────────────────────────────────
// Cambia aquí los datos legales. El resto del aviso los toma de estas constantes.
// ─────────────────────────────────────────────────────────────────────────────
const RESPONSABLES =
  "Mauro Sebastián Rodríguez Ramírez y Cristo Gael Tolentino Fabela";
const DOMICILIO = "León, Guanajuato, México";
const ULTIMA_ACTUALIZACION = "4 de diciembre de 2026";

export const metadata: Metadata = {
  title: `Aviso de privacidad — ${brand.name}`,
  description: `Cómo ${brand.name} trata los datos personales de quienes nos contactan, de nuestros clientes y de las personas que escriben a los asistentes de WhatsApp que operamos.`,
};

type Seccion = { id: string; titulo: string; cuerpo: React.ReactNode };

const correo = (
  <a
    href={`mailto:${brand.contact.email}`}
    className="font-semibold text-rotulo underline underline-offset-2"
  >
    {brand.contact.email}
  </a>
);

const secciones: Seccion[] = [
  {
    id: "responsable",
    titulo: "1. Quién es el responsable",
    cuerpo: (
      <>
        <p>
          {brand.name} es el nombre comercial con el que {RESPONSABLES}{" "}
          (en adelante, «{brand.name}» o «nosotros») prestan servicios de
          inteligencia artificial, con domicilio en {DOMICILIO}. Somos
          responsables del tratamiento de tus datos personales conforme a la
          Ley Federal de Protección de Datos Personales en Posesión de los
          Particulares y su normativa aplicable.
        </p>
        <p>Contacto para todo lo relacionado con tus datos: {correo}.</p>
      </>
    ),
  },
  {
    id: "a-quien-aplica",
    titulo: "2. A quién aplica este aviso",
    cuerpo: (
      <>
        <p>Tratamos datos en dos papeles distintos:</p>
        <ul>
          <li>
            <strong>Como responsables</strong>, de las personas que nos
            contactan (por este sitio, WhatsApp o correo) y de los
            representantes de los negocios que contratan nuestros servicios.
          </li>
          <li>
            <strong>Como encargados</strong>, de las personas que escriben al
            asistente de WhatsApp de un negocio cliente (por ejemplo, sus
            pacientes o clientes). En ese caso el responsable es el negocio, y
            nosotros tratamos los datos solo por su cuenta, conforme a sus
            instrucciones y al contrato que tenemos con él. Para ejercer tus
            derechos sobre esos datos, dirígete primero al negocio; también
            puedes escribirnos y le haremos llegar tu solicitud.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "datos",
    titulo: "3. Qué datos tratamos",
    cuerpo: (
      <>
        <p>
          <strong>Prospectos y clientes:</strong> nombre, nombre del negocio,
          teléfono, correo electrónico, ciudad, datos de facturación y lo que
          nos cuentes sobre tu negocio para preparar una propuesta.
        </p>
        <p>
          <strong>Personas que escriben al asistente de un negocio:</strong>{" "}
          número de WhatsApp y nombre de perfil, el contenido de los mensajes
          (texto y, cuando el servicio lo incluye, notas de voz), fecha y hora,
          y los datos de la cita que pidan agendar (nombre, servicio, día y
          hora).
        </p>
        <p>
          <strong>Datos sensibles:</strong> no los solicitamos. Sin embargo,
          una persona puede escribir información de salud u otra información
          sensible en la conversación (por ejemplo, al agendar en una clínica).
          Esa información se trata solo para atender su solicitud, por cuenta
          del negocio, y con las mismas medidas de seguridad que el resto.
        </p>
        <p>
          Este sitio no usa cookies de publicidad ni herramientas de analítica.
        </p>
      </>
    ),
  },
  {
    id: "finalidades",
    titulo: "4. Para qué los usamos",
    cuerpo: (
      <>
        <p>
          <strong>Finalidades necesarias</strong> para la relación que tienes
          con nosotros o con el negocio:
        </p>
        <ul>
          <li>Responder tus mensajes y solicitudes de demostración.</li>
          <li>Preparar propuestas, contratos y facturas.</li>
          <li>
            Instalar, operar, dar soporte y mantener los asistentes de
            WhatsApp y demás servicios contratados.
          </li>
          <li>
            Por cuenta del negocio cliente: contestar a sus clientes, agendar,
            reprogramar o cancelar citas, y mostrar las conversaciones en el
            panel privado del negocio.
          </li>
          <li>Cumplir obligaciones legales y fiscales.</li>
        </ul>
        <p>
          <strong>Finalidad adicional</strong> (no necesaria): enviarte
          información sobre nuevos servicios de {brand.name}. Si no quieres
          recibirla, escríbenos a {correo} en cualquier momento; negarte no
          afecta el servicio.
        </p>
        <p>
          No vendemos datos personales. No usamos las conversaciones de los
          clientes de un negocio para fines propios ni para publicidad.
        </p>
      </>
    ),
  },
  {
    id: "proveedores",
    titulo: "5. Con quién los compartimos",
    cuerpo: (
      <>
        <p>
          Para prestar el servicio nos apoyamos en proveedores que tratan los
          datos por nuestra cuenta (o por cuenta del negocio) y solo para
          ese fin. Algunos están fuera de México:
        </p>
        <ul>
          <li>
            <strong>WhatsApp (Meta Platforms)</strong>: envío y recepción de
            los mensajes.
          </li>
          <li>
            <strong>Proveedor de inteligencia artificial (Anthropic)</strong>:
            genera las respuestas del asistente a partir de la conversación.
          </li>
          <li>
            <strong>Agenda del negocio</strong> (por ejemplo, Google Calendar
            o Huli Practice): registro de las citas que la persona solicita.
          </li>
          <li>
            <strong>Alojamiento y respaldos</strong>: servidores donde corre
            el servicio y almacenamiento cifrado de copias de seguridad.
          </li>
        </ul>
        <p>
          Fuera de estos casos, solo compartimos datos cuando lo exige la ley
          o lo ordena una autoridad competente.
        </p>
      </>
    ),
  },
  {
    id: "seguridad",
    titulo: "6. Cómo los protegemos y cuánto tiempo los guardamos",
    cuerpo: (
      <>
        <p>
          Cada negocio cliente tiene su propia base de datos, separada de las
          demás. El panel está protegido con usuario y contraseña, las
          credenciales se guardan fuera del código y los respaldos se cifran.
          Solo accede a los datos el personal que lo necesita para operar el
          servicio.
        </p>
        <p>
          Conservamos los datos mientras dure la relación con nosotros o con
          el negocio. Al terminar el servicio, los datos del negocio se le
          entregan o se eliminan según el contrato, salvo lo que debamos
          conservar por obligación legal.
        </p>
      </>
    ),
  },
  {
    id: "derechos",
    titulo: "7. Tus derechos (ARCO) y cómo ejercerlos",
    cuerpo: (
      <>
        <p>
          Puedes <strong>acceder</strong> a tus datos,{" "}
          <strong>rectificarlos</strong>, pedir que los{" "}
          <strong>cancelemos</strong> u <strong>oponerte</strong> a su uso.
          También puedes <strong>revocar tu consentimiento</strong> o limitar
          el uso de tus datos.
        </p>
        <p>Para hacerlo, escribe a {correo} indicando:</p>
        <ul>
          <li>tu nombre y un medio para responderte;</li>
          <li>
            un documento que acredite tu identidad (o la de tu representante);
          </li>
          <li>qué derecho quieres ejercer y sobre qué datos;</li>
          <li>
            si escribiste al asistente de un negocio, el nombre del negocio y
            el número desde el que escribiste.
          </li>
        </ul>
        <p>
          Te responderemos en un máximo de 20 días hábiles y, si procede, lo
          haremos efectivo dentro de los 15 días hábiles siguientes.
        </p>
      </>
    ),
  },
  {
    id: "eliminacion",
    titulo: "8. Cómo pedir que se borren tus datos",
    cuerpo: (
      <>
        <p>
          Escribe a {correo} con el asunto «Eliminación de datos», el número
          de WhatsApp desde el que escribiste y, si aplica, el nombre del
          negocio. Borraremos tus conversaciones y datos de contacto de
          nuestros sistemas, o se lo pediremos al negocio cuando sea el
          responsable, y te confirmaremos por el mismo medio. Las citas que ya
          estén en la agenda del negocio las gestiona directamente el negocio.
        </p>
      </>
    ),
  },
  {
    id: "cambios",
    titulo: "9. Cambios a este aviso",
    cuerpo: (
      <p>
        Si cambiamos este aviso, publicaremos la nueva versión en esta misma
        página con su fecha de actualización.
      </p>
    ),
  },
];

export default function Privacidad() {
  return (
    <>
      <header className="border-b border-linea bg-papel">
        <nav
          aria-label="Principal"
          className="mx-auto flex w-full max-w-[84rem] items-center justify-between gap-6 px-5 py-3.5 sm:px-8"
        >
          <Link href="/" className="flex items-center gap-2.5">
            <MarcaZyntell size={30} />
            <span className="tecnica text-[1.12rem] font-extrabold text-slate">
              {brand.name}
            </span>
          </Link>
          <Link
            href="/"
            className="text-[0.9rem] font-medium text-slate-suave transition-colors hover:text-rotulo"
          >
            ← Volver al inicio
          </Link>
        </nav>
      </header>

      <main className="bg-papel">
        <article className="mx-auto w-full max-w-[46rem] px-5 py-14 sm:px-8 sm:py-20">
          <p className="mono text-[0.72rem] tracking-[0.12em] text-slate-suave uppercase">
            Última actualización: {ULTIMA_ACTUALIZACION}
          </p>
          <h1 className="tecnica mt-3 text-[2rem] leading-tight font-extrabold text-slate sm:text-[2.5rem]">
            Aviso de privacidad
          </h1>
          <p className="mt-5 text-[1.02rem] leading-relaxed text-slate-suave">
            Este aviso explica qué datos personales tratamos, para qué, con
            quién los compartimos y cómo puedes ejercer tus derechos.
          </p>

          <nav
            aria-label="Contenido"
            className="mt-10 rounded-lg border border-linea bg-linea-suave px-5 py-4"
          >
            <ol className="space-y-1.5 text-[0.92rem]">
              {secciones.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-slate-suave transition-colors hover:text-rotulo"
                  >
                    {s.titulo}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {secciones.map((s) => (
            <section key={s.id} id={s.id} className="mt-12 scroll-mt-6">
              <h2 className="tecnica text-[1.3rem] font-extrabold text-slate">
                {s.titulo}
              </h2>
              <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-slate-suave [&_li]:mt-2 [&_strong]:text-slate [&_ul]:list-disc [&_ul]:pl-5">
                {s.cuerpo}
              </div>
            </section>
          ))}
        </article>
      </main>

      <Footer />
    </>
  );
}
