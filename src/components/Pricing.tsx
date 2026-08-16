import { Check } from "lucide-react";
import { brand } from "@/config/brand";

export default function Pricing() {
  const { title, subtitle, plans } = brand.pricing;

  return (
    <section id="precios" className="muro border-t-4 border-rotulo">
      <div className="mx-auto w-full max-w-[76rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2
          className="letrero max-w-[17ch] text-[clamp(2.1rem,5.4vw,4rem)]"
        >
          {title}
        </h2>
        <p className="mt-7 max-w-[56ch] text-[1.06rem] leading-relaxed text-tinta-suave">
          {subtitle}
        </p>

        {/* Dos tableros de precios, como el pizarrón de servicios del local */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {plans.map((plan) => {
            const destacado = plan.highlight;
            return (
              <div
                key={plan.name}
                className={`flex flex-col p-8 sm:p-10 ${
                  destacado
                    ? "tabla-azul marco-rotulo"
                    : "border-[3px] border-rotulo bg-lamina"
                }`}
              >
                {/* El plan destacado ya se distingue por su tablero azul con
                    marco: no necesita una placa-eyebrow encima del nombre. */}
                <h3
                  className={`text-[clamp(1.8rem,4vw,2.6rem)] ${
                    destacado ? "letrero-claro" : "letrero"
                  }`}
                >
                  {plan.name}
                </h3>

                <p
                  className={`mt-5 max-w-[42ch] text-[1rem] leading-relaxed ${
                    destacado ? "text-lamina/85" : "text-tinta-suave"
                  }`}
                >
                  {plan.description}
                </p>

                {/* La guía verbal vuelve dentro del cuerpo de la tarjeta, no
                    como placa encima del titular. Y sin inventar clientes. */}
                {destacado && (
                  <p className="mt-4 text-[0.95rem] font-semibold text-oro">
                    Recomendado si además de responder necesitas agendar citas.
                  </p>
                )}

                <div
                  className={`mt-8 h-1 w-full ${
                    destacado ? "bg-oro" : "bg-sangre"
                  }`}
                  aria-hidden="true"
                />

                <ul className="mt-8 flex-1 space-y-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check
                        size={17}
                        strokeWidth={3}
                        aria-hidden="true"
                        className={`mt-0.5 shrink-0 ${
                          destacado ? "text-oro" : "text-sangre"
                        }`}
                      />
                      <span
                        className={`text-[0.97rem] leading-snug ${
                          destacado ? "text-lamina" : "text-tinta"
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={brand.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-10 ${
                    destacado ? "boton-pintado" : "boton-borde"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>

        <p className="mt-10 max-w-[62ch] text-[0.95rem] leading-relaxed text-tinta-suave">
          Estos planes cubren el agente de WhatsApp. Las demás automatizaciones
          —web, aplicaciones, procesos, contenido— se cotizan a la medida.
          Escríbenos y armamos el paquete que necesita tu negocio, sin
          compromiso.
        </p>
      </div>
    </section>
  );
}
