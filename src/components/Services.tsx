import { ArrowRight } from "lucide-react";
import { brand } from "@/config/brand";
import Icono from "./Icono";

/* "Más allá del WhatsApp": la amplitud del estudio. Deja fuera el agente
   estrella (ya vive en el hero y en la sección del agente) y da peso propio
   a las demás automatizaciones, que antes estaban escondidas en una lista. */

export default function Services() {
  const { items, advantage, diagnosis } = brand.services;
  const otros = items.filter((s) => !s.featured);

  const mensaje = encodeURIComponent(diagnosis.message);
  const wa = brand.contact.whatsapp.split("?")[0] + `?text=${mensaje}`;

  return (
    <section id="servicios" className="tabla-azul border-y-4 border-oro">
      <div className="mx-auto w-full max-w-[88rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="letrero-claro max-w-[16ch] text-[clamp(2.1rem,5.4vw,4rem)]">
          Más allá del WhatsApp
        </h2>
        <p className="mt-7 max-w-[58ch] text-[1.08rem] leading-relaxed text-lamina/90">
          El agente de WhatsApp es nuestro producto estrella, pero no lo único.
          Zyntell automatiza tu negocio entero con inteligencia artificial:
          procesos, sitios, aplicaciones, contenido y estrategia.
        </p>

        <ul className="mt-14 grid gap-x-12 border-t-2 border-oro/35 sm:grid-cols-2">
          {otros.map((s) => (
            <li
              key={s.title}
              className="grid grid-cols-[auto_1fr] gap-x-5 border-b-2 border-oro/35 py-8"
            >
              <Icono
                nombre={s.icon}
                size={34}
                className="mt-1 text-oro"
                strokeWidth={1.6}
              />
              <div>
                <h3 className="letrero-seco text-[1.28rem] text-lamina">
                  {s.title}
                </h3>
                <p className="mt-2.5 max-w-[48ch] text-[0.98rem] leading-relaxed text-lamina/80">
                  {s.desc}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-[56ch] text-[1.15rem] leading-snug font-semibold text-oro">
          {advantage}
        </p>

        {/* Franja de diagnóstico: invita a automatizar cualquier proceso */}
        <div className="mt-12 flex flex-col gap-5 border-[3px] border-oro bg-rotulo-hondo p-7 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <div>
            <h3 className="letrero-seco text-[1.24rem] text-oro">
              {diagnosis.title}
            </h3>
            <p className="mt-2 max-w-[52ch] text-[0.96rem] leading-relaxed text-lamina/80">
              {diagnosis.subtitle}
            </p>
          </div>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="boton-pintado shrink-0"
          >
            {diagnosis.cta}
            <ArrowRight size={17} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
