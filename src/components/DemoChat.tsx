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
    sello: "Pasó a modo humano · el agente espera",
  },
];

export default function DemoChat() {
  const [activo, setActivo] = useState(0);
  const hilo = HILOS[activo];

  return (
    <section className="lamina">
      <div className="mx-auto w-full max-w-[80rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="letrero max-w-[17ch] text-[clamp(2.1rem,5.4vw,4rem)]">
          Léelo tú mismo
        </h2>
        <p className="mt-7 max-w-[54ch] text-[1.06rem] leading-relaxed text-tinta-suave">
          Así es el panel privado desde el que controlas todo. Abre cualquier
          conversación y juzga la calidad de las respuestas — incluida la
          última, donde el agente reconoce que no le toca contestar y avisa a
          tu equipo.
        </p>

        <div className="marco-rotulo mt-12 grid overflow-hidden bg-lamina sm:grid-cols-[15rem_1fr] lg:grid-cols-[19rem_1fr]">
          {/* Lista de conversaciones */}
          <div className="border-b-2 border-lamina-honda sm:border-r-2 sm:border-b-0">
            <p className="tabla-azul px-4 py-2.5 text-[0.66rem] font-semibold tracking-[0.16em] text-oro uppercase">
              Conversaciones
            </p>
            <ul>
              {HILOS.map((h, i) => (
                <li key={h.nombre}>
                  <button
                    type="button"
                    onClick={() => setActivo(i)}
                    aria-current={i === activo}
                    className={`block w-full border-b-2 border-lamina-honda px-4 py-3.5 text-left transition-colors ${
                      i === activo
                        ? "bg-muro"
                        : "bg-lamina hover:bg-muro/60"
                    }`}
                  >
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="letrero-seco truncate text-[0.92rem] text-rotulo">
                        {h.nombre}
                      </span>
                      <span className="shrink-0 text-[0.6rem] text-tinta-suave">
                        {h.cuando}
                      </span>
                    </span>
                    <span className="mt-1 block truncate text-[0.78rem] text-tinta-suave">
                      {h.resumen}
                    </span>
                    <span
                      className={`mt-2 inline-block px-1.5 py-0.5 text-[0.58rem] font-bold tracking-[0.12em] uppercase ${
                        h.modo === "ia"
                          ? "bg-rotulo text-lamina"
                          : "bg-sangre text-lamina"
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
          <div className="flex min-h-[24rem] flex-col">
            <div className="tabla-azul flex items-center gap-3 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="letrero-seco truncate text-[0.92rem] text-lamina">
                  {hilo.nombre}
                </p>
                <p className="truncate text-[0.66rem] text-lamina/60">
                  {hilo.negocio}
                </p>
              </div>
              <span
                className={`shrink-0 border-2 px-2 py-0.5 text-[0.6rem] font-bold tracking-[0.12em] uppercase ${
                  hilo.modo === "ia"
                    ? "border-oro text-oro"
                    : "border-sangre bg-sangre text-lamina"
                }`}
              >
                {hilo.modo === "ia" ? "Modo IA" : "Modo humano"}
              </span>
            </div>

            <div className="muro flex-1 space-y-2.5 px-4 py-5">
              {/* initial={false}: el primer render sale visible del servidor.
                  Solo se anima el cambio de una conversación a otra.        */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activo}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-2.5"
                >
                  {hilo.turnos.map((t, i) => (
                    <div
                      key={i}
                      className={`flex ${
                        t.de === "agente" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <p
                        className={`max-w-[84%] border-2 px-3 py-2 text-[0.85rem] leading-snug ${
                          t.de === "agente"
                            ? "border-rotulo-hondo bg-rotulo text-lamina"
                            : "border-lamina-honda bg-lamina text-tinta"
                        }`}
                      >
                        {t.texto}
                      </p>
                    </div>
                  ))}

                  {hilo.sello && (
                    <div className="flex justify-end pt-1.5">
                      <p className="border-[3px] border-sangre px-3 py-1.5 text-[0.68rem] font-bold tracking-wide text-sangre uppercase">
                        {hilo.sello}
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2 border-t-2 border-lamina-honda bg-lamina px-4 py-3">
              <UserCog size={14} className="shrink-0 text-rotulo" aria-hidden="true" />
              <p className="text-[0.72rem] leading-tight text-tinta-suave">
                Tú decides quién contesta. El cambio es de un clic y el agente
                nunca se mete cuando le dijiste que no.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-3 text-[0.68rem] tracking-wide text-tinta-suave">
          Demostración con datos ficticios.
        </p>
      </div>
    </section>
  );
}
