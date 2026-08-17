import { ArrowRight } from "lucide-react";
import { brand } from "@/config/brand";
import Icono from "./Icono";

/* "Más allá del WhatsApp": la amplitud del estudio. Deja fuera el agente
   estrella (ya vive arriba) y da peso propio a las demás automatizaciones. */

export default function Services() {
  const { items, advantage, diagnosis } = brand.services;
  const otros = items.filter((s) => !s.featured);

  const mensaje = encodeURIComponent(diagnosis.message);
  const wa = brand.contact.whatsapp.split("?")[0] + `?text=${mensaje}`;

  return (
    <section id="servicios" className="border-b border-linea bg-nube">
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="tecnica max-w-[18ch] text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.08] font-extrabold text-slate">
          Más allá del WhatsApp
        </h2>
        <p className="mt-5 max-w-[58ch] text-[1.06rem] leading-relaxed text-slate-suave">
          El agente de WhatsApp es nuestro producto estrella, pero no lo único.
          Zyntell automatiza tu negocio entero con inteligencia artificial:
          procesos, sitios, aplicaciones, contenido y estrategia.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {otros.map((s) => (
            <div key={s.title} className="tarjeta-tec flex flex-col p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-oro/40 bg-oro-tenue">
                <Icono
                  nombre={s.icon}
                  size={19}
                  strokeWidth={2}
                  className="text-oro-hondo"
                />
              </span>
              <h3 className="tecnica mt-4 text-[1.08rem] font-semibold text-slate">
                {s.title}
              </h3>
              <p className="mt-2 text-[0.93rem] leading-relaxed text-slate-suave">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <p className="tecnica mt-11 max-w-[56ch] text-[1.2rem] leading-snug font-semibold text-slate">
          {advantage}
        </p>

        {/* Diagnóstico */}
        <div className="mt-10 flex flex-col gap-5 rounded-xl border border-rotulo/20 bg-azul-tenue p-7 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <div>
            <h3 className="tecnica text-[1.2rem] font-bold text-slate">
              {diagnosis.title}
            </h3>
            <p className="mt-2 max-w-[52ch] text-[0.94rem] leading-relaxed text-slate-suave">
              {diagnosis.subtitle}
            </p>
          </div>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="boton-tec shrink-0"
          >
            {diagnosis.cta}
            <ArrowRight size={17} strokeWidth={2.4} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
