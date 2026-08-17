import { brand } from "@/config/brand";
import Icono from "./Icono";

export default function UseCases() {
  return (
    <section id="casos-de-uso" className="border-b border-linea bg-nube">
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="tecnica max-w-[16ch] text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.08] font-extrabold text-slate">
          Negocios como el tuyo
        </h2>
        <p className="mt-5 max-w-[52ch] text-[1.06rem] leading-relaxed text-slate-suave">
          Sectores donde el agente ya está pensado para trabajar. Si el tuyo no
          está en la lista, igual se diseña a la medida.
        </p>

        <ul className="mt-11 flex flex-wrap gap-2.5">
          {brand.useCases.map((c) => (
            <li
              key={c.title}
              className="flex items-center gap-2.5 rounded-lg border border-linea bg-papel px-4 py-2.5"
            >
              <Icono
                nombre={c.icon}
                size={17}
                className="text-rotulo"
                strokeWidth={2}
              />
              <span className="tecnica text-[0.93rem] font-medium text-slate">
                {c.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
