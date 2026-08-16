import { brand } from "@/config/brand";
import Icono from "./Icono";

/* Línea de especialidad a pincel para cada azulejo: la segunda voz. */
const PINCEL: string[] = [
  "día y noche",
  "sin llamadas",
  "todo a la vista",
  "cuando tú digas",
];

export default function Solutions() {
  const { title, subtitle, items } = brand.solutions;

  return (
    <section id="soluciones" className="lamina">
      <div className="mx-auto w-full max-w-[82rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="letrero max-w-[19ch] text-[clamp(2.1rem,5.4vw,4rem)]">
          {title}
        </h2>
        <p className="mt-7 max-w-[54ch] text-[1.06rem] leading-relaxed text-tinta-suave">
          {subtitle}
        </p>

        {/* Azulejos pintados a sangre, en damero azul/oro: un tablero de
            bloques, no otra lista numerada como las secciones vecinas. */}
        <div className="mt-14 grid gap-[3px] border-[3px] border-rotulo bg-rotulo sm:grid-cols-2">
          {items.map((s, i) => {
            const azul = i === 0 || i === 3;
            return (
              <div
                key={s.title}
                className={`flex min-h-[15rem] flex-col p-7 sm:p-9 ${
                  azul ? "fachada-azul" : "bg-oro"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <Icono
                    nombre={s.icon}
                    size={40}
                    strokeWidth={1.6}
                    className={azul ? "text-oro" : "text-rotulo"}
                  />
                  <span
                    className={`pincel text-[1.7rem] leading-none ${
                      azul ? "text-oro" : "text-sangre"
                    }`}
                  >
                    {PINCEL[i]}
                  </span>
                </div>

                <h3
                  className={`letrero-seco mt-auto pt-8 text-[clamp(1.3rem,2.6vw,1.9rem)] ${
                    azul ? "text-lamina" : "text-rotulo"
                  }`}
                >
                  {s.title}
                </h3>
                <p
                  className={`mt-3 max-w-[42ch] text-[0.98rem] leading-relaxed ${
                    azul ? "text-lamina/85" : "text-tinta"
                  }`}
                >
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
