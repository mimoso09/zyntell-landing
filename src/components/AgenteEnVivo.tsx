"use client";

import { useState } from "react";
import { Check, Phone } from "lucide-react";

/* Demostración con datos ficticios. Ningún nombre, negocio o teléfono
   de esta conversación corresponde a una persona o cliente real.
   La entrada es CSS: este panel está en el primer viewport y debe leerse
   aunque el JavaScript aún no haya hidratado.                            */
const NEGOCIO = "Estética Girasol";

type Turno = {
  de: "cliente" | "agente";
  texto: string;
  hora: string;
};

const CONVERSACION: Turno[] = [
  {
    de: "cliente",
    texto: "Hola, ¿tienen lugar mañana para corte?",
    hora: "6:46 p. m.",
  },
  {
    de: "agente",
    texto:
      "¡Hola Lucía! Sí. Mañana tenemos 11:00 a. m., 1:00 p. m. y 4:30 p. m. ¿Cuál te acomoda?",
    hora: "6:46 p. m.",
  },
  { de: "cliente", texto: "La 1 estaría perfecto", hora: "6:47 p. m." },
  {
    de: "agente",
    texto: `Listo. Corte de cabello, mañana a la 1:00 p. m. Te esperamos en ${NEGOCIO}.`,
    hora: "6:47 p. m.",
  },
];

export default function AgenteEnVivo() {
  const [modo, setModo] = useState<"ia" | "humano">("ia");

  return (
    <div className="w-full">
      <div className="vitrina bg-lamina">
        <div className="tabla-azul flex items-center gap-3 px-4 py-3">
          <span className="foco h-2.5 w-2.5 shrink-0 rounded-full bg-oro" />
          <div className="min-w-0 flex-1">
            <p className="letrero-seco truncate text-[0.82rem] text-lamina">
              {NEGOCIO}
            </p>
            <p className="truncate text-[0.68rem] tracking-wide text-lamina/60">
              Agente de WhatsApp · atendiendo
            </p>
          </div>

          <div
            role="group"
            aria-label="Modo de atención"
            className="flex shrink-0 border-2 border-oro"
          >
            {(["ia", "humano"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setModo(m)}
                aria-pressed={modo === m}
                className={`px-2.5 py-1 text-[0.63rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  modo === m
                    ? "bg-oro text-tinta"
                    : "bg-transparent text-lamina/70 hover:text-lamina"
                }`}
              >
                {m === "ia" ? "IA" : "Humano"}
              </button>
            ))}
          </div>
        </div>

        <div className="muro space-y-2.5 px-4 py-5">
          {CONVERSACION.map((turno, i) => (
            <div
              key={i}
              className={`revela flex ${
                turno.de === "agente" ? "justify-end" : "justify-start"
              }`}
              style={{ animationDelay: `${0.45 + i * 0.5}s` }}
            >
              <div
                className={`max-w-[86%] border-2 px-3 py-2 ${
                  turno.de === "agente"
                    ? "border-rotulo-hondo bg-rotulo text-lamina"
                    : "border-lamina-honda bg-lamina text-tinta"
                }`}
              >
                <p className="text-[0.8rem] leading-snug">{turno.texto}</p>
                <p
                  className={`cifras mt-1 text-[0.6rem] ${
                    turno.de === "agente" ? "text-lamina/55" : "text-tinta-suave"
                  }`}
                >
                  {turno.hora}
                </p>
              </div>
            </div>
          ))}

          {/* El umbral: el instante en que la cita queda agendada */}
          <div
            className="revela flex justify-end pt-1"
            style={{ animationDelay: `${0.45 + CONVERSACION.length * 0.5}s` }}
          >
            <div className="-rotate-2 border-[3px] border-sangre px-3 py-1.5">
              <p className="letrero-seco flex items-center gap-1.5 text-[0.72rem] text-sangre">
                <Check size={13} strokeWidth={3} aria-hidden="true" />
                Cita agendada
              </p>
              <p className="mt-0.5 text-[0.6rem] font-medium tracking-wide text-sangre/80">
                Sincronizada con Google Calendar
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t-2 border-lamina-honda bg-lamina px-4 py-2.5">
          <Phone size={12} className="shrink-0 text-rotulo" aria-hidden="true" />
          <p className="text-[0.68rem] leading-tight text-tinta-suave">
            {modo === "ia"
              ? "El agente responde solo. Puedes tomar el control cuando quieras."
              : "Tomaste el control. El agente espera hasta que le digas que siga."}
          </p>
        </div>
      </div>

      <p className="mt-2.5 text-center text-[0.65rem] tracking-wide text-tinta-suave">
        Demostración con datos ficticios.
      </p>
    </div>
  );
}
