import { brand } from "@/config/brand";
import Icono from "./Icono";

export default function UseCases() {
  return (
    <section id="casos-de-uso" className="muro border-t-4 border-rotulo">
      <div className="mx-auto w-full max-w-[82rem] px-5 py-20 sm:px-8 lg:py-28">
        <div>
          <h2 className="letrero max-w-[15ch] text-[clamp(2.1rem,5.4vw,4rem)]">
            Negocios como el tuyo
          </h2>
          <p className="mt-6 max-w-[48ch] text-[1.06rem] leading-relaxed text-tinta-suave">
            Sectores donde el agente ya está pensado para trabajar. Si el tuyo
            no está en la lista, igual se diseña a la medida.
          </p>
        </div>

        {/* Directorio compacto: dos columnas de renglones, denso a propósito */}
        <ul className="mt-14 grid gap-x-14 border-t-2 border-rotulo/25 sm:grid-cols-2">
          {brand.useCases.map((c) => (
            <li
              key={c.title}
              className="grid grid-cols-[auto_1fr] gap-x-4 border-b-2 border-rotulo/25 py-5"
            >
              <Icono
                nombre={c.icon}
                size={24}
                className="mt-0.5 text-sangre"
                strokeWidth={1.9}
              />
              <div>
                <h3 className="letrero-seco text-[1.02rem] text-rotulo">
                  {c.title}
                </h3>
                <p className="mt-1.5 max-w-[52ch] text-[0.92rem] leading-relaxed text-tinta-suave">
                  {c.desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
