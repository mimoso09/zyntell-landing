import { Check } from "lucide-react";
import { brand } from "@/config/brand";

export default function Pricing() {
  const { title, subtitle, plans } = brand.pricing;

  return (
    <section id="precios" className="border-b border-linea bg-papel">
      <div className="mx-auto w-full max-w-[76rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="tecnica max-w-[18ch] text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.08] font-extrabold text-slate">
          {title}
        </h2>
        <p className="mt-5 max-w-[58ch] text-[1.06rem] leading-relaxed text-slate-suave">
          {subtitle}
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {plans.map((plan) => {
            const destacado = plan.highlight;
            return (
              <div
                key={plan.name}
                className={`flex flex-col rounded-xl p-8 sm:p-9 ${
                  destacado
                    ? "border-2 border-rotulo bg-papel shadow-[0_8px_30px_rgba(18,59,107,.10)]"
                    : "border border-linea bg-nube"
                }`}
              >
                <h3 className="tecnica text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-slate">
                  {plan.name}
                </h3>

                <p className="mt-3 max-w-[42ch] text-[0.98rem] leading-relaxed text-slate-suave">
                  {plan.description}
                </p>

                {destacado && (
                  <p className="mono mt-4 text-[0.82rem] font-medium text-oro-hondo">
                    Recomendado si además de responder necesitas agendar citas.
                  </p>
                )}

                <div
                  className="mt-7 h-px w-full bg-linea"
                  aria-hidden="true"
                />

                <ul className="mt-7 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check
                        size={16}
                        strokeWidth={3}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-exito"
                      />
                      <span className="text-[0.95rem] leading-snug text-slate">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={brand.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-9 ${destacado ? "boton-tec" : "boton-tec-borde"}`}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>

        <p className="mt-9 max-w-[62ch] text-[0.94rem] leading-relaxed text-slate-suave">
          Estos planes cubren el agente de WhatsApp. Las demás automatizaciones
          —web, aplicaciones, procesos, contenido— se cotizan a la medida.
          Escríbenos y armamos el paquete que necesita tu negocio, sin
          compromiso.
        </p>
      </div>
    </section>
  );
}
