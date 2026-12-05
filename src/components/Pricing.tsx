import { Check, Minus } from "lucide-react";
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

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const destacado = plan.highlight;
            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-xl p-7 sm:p-8 ${
                  destacado
                    ? "border-2 border-rotulo bg-papel shadow-[0_8px_30px_rgba(18,59,107,.10)]"
                    : "border border-linea bg-nube"
                }`}
              >
                {plan.badge && (
                  <p className="mono absolute -top-3.5 left-7 rounded-full bg-oro px-3 py-1 text-[0.72rem] font-semibold tracking-wide text-slate uppercase sm:left-8">
                    {plan.badge}
                  </p>
                )}

                <h3 className="tecnica text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-slate">
                  {plan.name}
                </h3>

                <p className="mt-3 max-w-[42ch] text-[0.98rem] leading-relaxed text-slate-suave">
                  {plan.description}
                </p>

                <div
                  className="mt-7 h-px w-full bg-linea"
                  aria-hidden="true"
                />

                {plan.includesPrevious && (
                  <p className="mt-7 text-[0.95rem] font-semibold text-rotulo">
                    {plan.includesPrevious}
                  </p>
                )}

                <ul
                  className={`flex-1 space-y-3 ${plan.includesPrevious ? "mt-4" : "mt-7"}`}
                >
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
                  {plan.excludes.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Minus
                        size={16}
                        strokeWidth={3}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-slate-suave"
                      />
                      <span className="text-[0.95rem] leading-snug text-slate-suave">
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
