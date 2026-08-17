"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { UserCog } from "lucide-react";

/* Demostración con datos ficticios. Ninguna persona, negocio o teléfono
   de estas conversaciones corresponde a alguien real.                    */
type Turno = { de: "cliente" | "agente"; texto: string };

type Hilo = {
  nombre: string;
  negocio: string;
  cuando: string;
  modo: "ia" | "humano";
  resumen: string;
  turnos: Turno[];
  sello?: string;
};

const HILOS: Hilo[] = [
  {
    nombre: "Rocío Peña",
    negocio: "Barbería El Norte",
    cuando: "hace 2 min",
    modo: "ia",
    resumen: "Listo Rocío, quedas el jueves a las 5.",
    turnos: [
      { de: "cliente", texto: "¿Tienen espacio el jueves en la tarde?" },
      {
        de: "agente",
        texto:
          "Sí. El jueves tenemos 4:00, 5:00 y 6:30 p. m. ¿Cuál te queda mejor?",
      },
      { de: "cliente", texto: "5 pm" },
      {
        de: "agente",
        texto:
          "Listo Rocío, quedas el jueves a las 5:00 p. m. Te llega un recordatorio un día antes.",
      },
    ],
    sello: "Cita agendada · sincronizada con Google Calendar",
  },
  {
    nombre: "Diego Salas",
    negocio: "Barbería El Norte",
    cuando: "hace 18 min",
    modo: "ia",
    resumen: "El corte con barba sale en $280 y toma 45 min.",
    turnos: [
      { de: "cliente", texto: "cuanto sale el corte con barba?" },
      {
        de: "agente",
        texto:
          "El corte con barba sale en $280 y toma unos 45 minutos. Abrimos de lunes a sábado de 10:00 a. m. a 8:00 p. m.",
      },
      { de: "cliente", texto: "y sin cita puedo llegar?" },
      {
        de: "agente",
        texto:
          "Sí puedes llegar sin cita, pero con cita no esperas. ¿Te aparto un horario?",
      },
    ],
  },
  {
    nombre: "Tomás Vera",
    negocio: "Barbería El Norte",
    cuando: "hace 40 min",
    modo: "humano",
    resumen: "Se lo paso al equipo, te responden enseguida.",
    turnos: [
      {
        de: "cliente",
        texto:
          "Necesito factura y que me respeten un descuento que me ofrecieron por teléfono",
      },
      {
        de: "agente",
        texto:
          "Eso lo tiene que confirmar el equipo directamente. Ya les avisé y te responden en un momento. No te quedas sin atención.",
      },
    ],
    sello: "Escalado a un humano · el agente espera",
  },
];

export default function DemoChat() {
  const [activo, setActivo] = useState(0);
  const hilo = HILOS[activo];

  return (
    <section className="border-b border-linea bg-nube">
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="tecnica max-w-[20ch] text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.08] font-extrabold text-slate">
          Léelo tú mismo
        </h2>
        <p className="mt-5 max-w-[58ch] text-[1.06rem] leading-relaxed text-slate-suave">
          Este es el panel desde el que controlas todo. Abre cualquier
          conversación y juzga la calidad de las respuestas — incluida la
          última, donde el agente reconoce que no le toca contestar y avisa a tu
          equipo.
        </p>

        <div className="tarjeta-tec mt-12 grid overflow-hidden sm:grid-cols-[16rem_1fr] lg:grid-cols-[20rem_1fr]">
          {/* Lista de conversaciones */}
          <div className="border-b border-linea sm:border-r sm:border-b-0">
            <p className="mono border-b border-linea px-4 py-3 text-[0.7rem] tracking-[0.12em] text-slate-suave uppercase">
              Conversaciones
            </p>
            <ul>
              {HILOS.map((h, i) => (
                <li key={h.nombre}>
                  <button
                    type="button"
                    onClick={() => setActivo(i)}
                    aria-current={i === activo}
                    className={`block w-full border-b border-linea px-4 py-3.5 text-left transition-colors ${
                      i === activo ? "bg-azul-tenue" : "bg-papel hover:bg-nube"
                    }`}
                  >
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="tecnica truncate text-[0.94rem] font-semibold text-slate">
                        {h.nombre}
                      </span>
                      <span className="mono shrink-0 text-[0.66rem] text-slate-suave">
                        {h.cuando}
                      </span>
                    </span>
                    <span className="mt-1 block truncate text-[0.82rem] text-slate-suave">
                      {h.resumen}
                    </span>
                    <span
                      className={`mono mt-2 inline-block rounded px-1.5 py-0.5 text-[0.62rem] font-medium tracking-[0.08em] uppercase ${
                        h.modo === "ia"
                          ? "bg-exito-tenue text-exito"
                          : "bg-oro-tenue text-oro-hondo"
                      }`}
                    >
                      {h.modo === "ia" ? "IA" : "Humano"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Conversación abierta */}
          <div className="flex min-h-[24rem] flex-col bg-papel">
            <div className="flex items-center gap-3 border-b border-linea px-5 py-3.5">
              <div className="min-w-0 flex-1">
                <p className="tecnica truncate text-[0.95rem] font-semibold text-slate">
                  {hilo.nombre}
                </p>
                <p className="mono truncate text-[0.7rem] text-slate-suave">
                  {hilo.negocio}
                </p>
              </div>
              <span
                className={`mono shrink-0 rounded border px-2 py-1 text-[0.64rem] font-medium tracking-[0.08em] uppercase ${
                  hilo.modo === "ia"
                    ? "border-exito/40 bg-exito-tenue text-exito"
                    : "border-oro/50 bg-oro-tenue text-oro-hondo"
                }`}
              >
                {hilo.modo === "ia" ? "Modo IA" : "Modo humano"}
              </span>
            </div>

            <div className="flex-1 space-y-3 bg-nube px-5 py-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activo}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3"
                >
                  {hilo.turnos.map((t, i) => (
                    <div
                      key={i}
                      className={`flex ${
                        t.de === "agente" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <p
                        className={`max-w-[82%] rounded-xl px-3.5 py-2.5 text-[0.88rem] leading-snug ${
                          t.de === "agente"
                            ? "rounded-br-sm bg-rotulo text-white"
                            : "rounded-bl-sm border border-linea bg-papel text-slate"
                        }`}
                      >
                        {t.texto}
                      </p>
                    </div>
                  ))}

                  {hilo.sello && (
                    <div className="flex justify-end pt-1">
                      <p className="mono rounded-md border border-exito/40 bg-exito-tenue px-2.5 py-1.5 text-[0.7rem] font-medium text-exito">
                        {hilo.sello}
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2.5 border-t border-linea px-5 py-3.5">
              <UserCog
                size={15}
                className="shrink-0 text-slate-suave"
                aria-hidden="true"
              />
              <p className="text-[0.82rem] leading-tight text-slate-suave">
                Tú decides quién contesta. El cambio es de un clic y el agente
                nunca interviene cuando le dijiste que no.
              </p>
            </div>
          </div>
        </div>

        <p className="mono mt-3 text-[0.7rem] text-slate-suave">
          Demostración con datos ficticios
        </p>
      </div>
    </section>
  );
}
