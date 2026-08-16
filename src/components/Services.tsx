import { ArrowRight } from "lucide-react";
import { brand } from "@/config/brand";
import Icono from "./Icono";

export default function Services() {
  const { title, subtitle, advantage, items, diagnosis } = brand.services;
  const estrella = items.find((i) => i.featured) ?? items[0];
  const resto = items.filter((i) => i !== estrella);

  const mensaje = encodeURIComponent(diagnosis.message);
  const wa = brand.contact.whatsapp.split("?")[0] + `?text=${mensaje}`;

  return (
    <section id="servicios" className="muro border-t-4 border-rotulo">
      <div className="mx-auto w-full max-w-[88rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2
          className="letrero max-w-[20ch] text-[clamp(2.1rem,5.4vw,4rem)]"
        >
          {title}
        </h2>

        <p className="mt-7 max-w-[52ch] text-[1.06rem] leading-relaxed text-tinta-suave">
          {subtitle}
        </p>

        {/* El producto estrella ocupa su propio tablero pintado */}
        <div
          className="tabla-azul marco-rotulo mt-12 flex flex-col gap-6 p-7 sm:p-10 lg:flex-row lg:items-center lg:gap-12"
        >
          <div className="flex-1">
            {/* Sin placa encima del titular: el craft floor prohíbe el eyebrow
                sin excepción. La jerarquía la da la escala del tablero. */}
            <h3 className="letrero-claro text-[clamp(2rem,4vw,3.1rem)] leading-tight">
              {estrella.title}
            </h3>
            <p className="mt-5 max-w-[46ch] text-[1rem] leading-relaxed text-lamina/85">
              {estrella.desc}
            </p>
          </div>
          <div
            className="flex shrink-0 items-center justify-center border-[3px] border-oro p-7"
            aria-hidden="true"
          >
            <Icono nombre={estrella.icon} size={72} className="text-oro" strokeWidth={1.5} />
          </div>
        </div>

        {/* Lo demás: un renglonado de servicios, no una rejilla de tarjetas */}
        <ul className="mt-14 border-t-2 border-rotulo/25">
          {resto.map((s) => (
            <li
              key={s.title}
              className="grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-2 border-b-2 border-rotulo/25 py-6 sm:grid-cols-[auto_20rem_1fr] sm:gap-x-8"
            >
              <Icono nombre={s.icon} size={26} className="mt-1 text-sangre" />
              <h3 className="letrero-seco text-[1.06rem] text-rotulo">
                {s.title}
              </h3>
              <p className="col-start-2 max-w-[62ch] text-[0.95rem] leading-relaxed text-tinta-suave sm:col-start-3">
                {s.desc}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-[56ch] text-[1.12rem] leading-snug font-semibold text-rotulo">
          {advantage}
        </p>

        {/* Franja pintada de diagnóstico */}
        <div className="mt-12 flex flex-col gap-5 border-[3px] border-sangre bg-lamina p-7 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <div>
            <h3 className="letrero-seco text-[1.22rem] text-sangre">
              {diagnosis.title}
            </h3>
            <p className="mt-2 max-w-[52ch] text-[0.95rem] leading-relaxed text-tinta-suave">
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
