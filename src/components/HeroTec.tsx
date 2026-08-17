import { ArrowRight, Calendar, Check, Cpu, MessageCircle } from "lucide-react";
import { brand } from "@/config/brand";

/* Hero del mundo técnico claro. La entrada es CSS (no JavaScript): este
   viewport se ve antes de que el bundle hidrate. */
const paso = (i: number) => ({ animationDelay: `${i * 0.08}s` });

/* El flujo es la pieza que vende automatización: el visitante VE el sistema
   trabajando, no lee que existe. Datos ficticios, etiquetados abajo. */
const FLUJO = [
  {
    icono: MessageCircle,
    titulo: "Entra un mensaje",
    detalle: "«¿Tienen lugar mañana para corte?»",
    marca: "18:46:02",
    tono: "verde" as const,
  },
  {
    icono: Cpu,
    titulo: "La IA entiende y responde",
    detalle: "Consulta horarios libres y propone tres opciones",
    marca: "1.9 s",
    tono: "oro" as const,
  },
  {
    icono: Calendar,
    titulo: "Cita agendada",
    detalle: "Sincronizada con Google Calendar",
    marca: "18:47:10",
    tono: "azul" as const,
  },
];

const TONOS = {
  verde: { bg: "bg-exito-tenue", borde: "border-exito/40", texto: "text-exito" },
  oro: { bg: "bg-oro-tenue", borde: "border-oro/50", texto: "text-oro-hondo" },
  azul: { bg: "bg-azul-tenue", borde: "border-rotulo/25", texto: "text-rotulo" },
};

export default function HeroTec() {
  return (
    <section id="inicio" className="rejilla-tecnica border-b border-linea">
      <div className="mx-auto grid w-full max-w-[84rem] items-center gap-12 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-[1.03fr_0.97fr] lg:gap-16 lg:pt-24 lg:pb-28">
        {/* ── Argumento ── */}
        <div>
          <p
            className="mono revela flex items-center gap-2.5 text-[0.76rem] tracking-[0.14em] text-slate-suave uppercase"
            style={paso(0)}
          >
            <span className="latido inline-block h-2 w-2 rounded-full bg-exito" />
            Sistemas de automatización con IA
          </p>

          <h1
            className="tecnica revela mt-6 text-[clamp(2.5rem,5.6vw,4.15rem)] leading-[1.04] font-extrabold text-slate"
            style={paso(1)}
          >
            Automatiza tu negocio
            <br />
            con inteligencia artificial
          </h1>

          <p
            className="revela mt-6 max-w-[38rem] text-[1.1rem] leading-relaxed text-slate-suave"
            style={paso(2)}
          >
            Conectamos WhatsApp, tu agenda y tus sistemas en flujos que trabajan
            solos las 24 horas. Diseñamos, implementamos y mantenemos la
            automatización completa de tu operación.
          </p>

          <div
            className="revela mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={paso(3)}
          >
            <a
              href={brand.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="boton-tec"
            >
              {brand.hero.cta1}
              <ArrowRight size={17} strokeWidth={2.4} aria-hidden="true" />
            </a>
            <a href="#como-funciona" className="boton-tec-borde">
              {brand.hero.cta2}
            </a>
          </div>

          <div
            className="revela mt-10 flex flex-wrap gap-x-7 gap-y-2.5 border-t border-linea pt-6"
            style={paso(4)}
          >
            {[
              "Tu propio número de WhatsApp",
              "Base de datos aislada",
              "Control humano en un clic",
            ].map((t) => (
              <span
                key={t}
                className="flex items-center gap-2 text-[0.87rem] text-slate-suave"
              >
                <Check
                  size={14}
                  strokeWidth={3}
                  className="text-exito"
                  aria-hidden="true"
                />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* ── El sistema, funcionando ── */}
        <div className="revela" style={paso(2)}>
          <div className="tarjeta-tec p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-linea pb-4">
              <p className="mono flex items-center gap-2 text-[0.72rem] tracking-[0.12em] text-slate-suave uppercase">
                <span className="latido inline-block h-1.5 w-1.5 rounded-full bg-exito" />
                Flujo activo
              </p>
              <p className="mono text-[0.72rem] text-slate-suave">
                agente-whatsapp
              </p>
            </div>

            <ol className="mt-5">
              {FLUJO.map((f, i) => {
                const Glifo = f.icono;
                const tono = TONOS[f.tono];
                return (
                  <li key={f.titulo}>
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${tono.bg} ${tono.borde}`}
                      >
                        <Glifo
                          size={17}
                          strokeWidth={2}
                          className={tono.texto}
                          aria-hidden="true"
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                          <p className="tecnica text-[0.98rem] font-semibold text-slate">
                            {f.titulo}
                          </p>
                          <span className="mono shrink-0 text-[0.7rem] text-slate-suave">
                            {f.marca}
                          </span>
                        </div>
                        <p className="mt-1 text-[0.87rem] leading-snug text-slate-suave">
                          {f.detalle}
                        </p>
                      </div>
                    </div>
                    {i < FLUJO.length - 1 && (
                      <div
                        className="ml-[1.05rem] h-6 w-px bg-linea"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })}
            </ol>

            <div className="mt-5 flex items-center justify-between border-t border-linea pt-4">
              <p className="text-[0.82rem] text-slate-suave">
                Sin intervención humana
              </p>
              <p className="mono flex items-center gap-1.5 text-[0.78rem] font-medium text-exito">
                <Check size={13} strokeWidth={3} aria-hidden="true" />
                Completado
              </p>
            </div>
          </div>

          <p className="mono mt-3 text-center text-[0.7rem] text-slate-suave">
            Demostración con datos ficticios
          </p>
        </div>
      </div>
    </section>
  );
}
