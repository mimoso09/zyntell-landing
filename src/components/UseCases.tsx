import { brand } from "@/config/brand";
import Icono from "./Icono";

/* Directorio compacto de sectores: placas de icono + nombre, sin la
   descripción por sector que repetía la misma idea ocho veces. */

export default function UseCases() {
  return (
    <section id="casos-de-uso" className="lamina">
      <div className="mx-auto w-full max-w-[82rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="letrero max-w-[15ch] text-[clamp(2.1rem,5.4vw,4rem)]">
          Negocios como el tuyo
        </h2>
        <p className="mt-7 max-w-[50ch] text-[1.06rem] leading-relaxed text-tinta-suave">
          Sectores donde el agente ya está pensado para trabajar. Si el tuyo no
          está en la lista, igual se diseña a la medida.
        </p>

        <ul className="mt-12 flex flex-wrap gap-3">
          {brand.useCases.map((c) => (
            <li
              key={c.title}
              className="flex items-center gap-2.5 border-2 border-rotulo bg-lamina px-4 py-2.5"
            >
              <Icono
                nombre={c.icon}
                size={20}
                className="text-sangre"
                strokeWidth={1.9}
              />
              <span className="letrero-seco text-[0.95rem] text-rotulo">
                {c.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
