import { brand } from "@/config/brand";
import Icono from "./Icono";

/* Sección del agente de WhatsApp: funde el dolor (Problemas), la solución
   (Soluciones) y la garantía (Confianza) en una sola narrativa, sin repetir
   "dashboard" y "control humano" en dos sitios como antes. */

const PINCEL = ["día y noche", "sin llamadas", "todo a la vista", "cuando tú digas"];

export default function Agente() {
  const dolores = brand.problems.items;
  const capacidades = brand.solutions.items;
  // Solo los puntos que NO repiten a las capacidades de arriba:
  // base de datos aislada y tu propio número. Dashboard y control humano
  // ya viven en las capacidades.
  const privacidad = brand.trust.items.filter((t) =>
    ["Database", "Smartphone"].includes(t.icon),
  );

  return (
    <section id="soluciones" className="muro border-t-4 border-rotulo">
      <div className="mx-auto w-full max-w-[82rem] px-5 py-20 sm:px-8 lg:py-28">
        {/* Dolor: el titular de la vieja sección Problemas abre la narrativa */}
        <h2 className="letrero max-w-[18ch] text-[clamp(2.1rem,5.4vw,4rem)]">
          {brand.problems.title}
        </h2>
        <p className="mt-7 max-w-[50ch] text-[1.06rem] leading-relaxed text-tinta-suave">
          {brand.problems.subtitle}
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {dolores.map((d) => (
            <li
              key={d.title}
              className="flex items-center gap-2.5 text-[0.98rem] font-medium text-tinta"
            >
              <Icono nombre={d.icon} size={20} className="text-sangre" strokeWidth={2} />
              {d.title}
            </li>
          ))}
        </ul>

        {/* Solución: el asistente y lo que hace, en azulejos de damero */}
        <h3 className="letrero-seco mt-16 max-w-[22ch] text-[clamp(1.5rem,3.4vw,2.4rem)] text-rotulo">
          {brand.solutions.title}
        </h3>
        <div className="mt-8 grid gap-[3px] border-[3px] border-rotulo bg-rotulo sm:grid-cols-2">
          {capacidades.map((s, i) => {
            const azul = i === 0 || i === 3;
            return (
              <div
                key={s.title}
                className={`flex min-h-[14rem] flex-col p-7 sm:p-9 ${
                  azul ? "fachada-azul" : "bg-oro"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <Icono
                    nombre={s.icon}
                    size={38}
                    strokeWidth={1.6}
                    className={azul ? "text-oro" : "text-rotulo"}
                  />
                  <span
                    className={`pincel text-[1.6rem] leading-none ${
                      azul ? "text-oro" : "text-sangre"
                    }`}
                  >
                    {PINCEL[i]}
                  </span>
                </div>
                <h4
                  className={`letrero-seco mt-auto pt-8 text-[clamp(1.25rem,2.4vw,1.8rem)] ${
                    azul ? "text-lamina" : "text-rotulo"
                  }`}
                >
                  {s.title}
                </h4>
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

        {/* Es tuyo: solo los puntos de privacidad que no se repiten arriba */}
        <div className="mt-12 border-[3px] border-rotulo bg-lamina p-7 sm:p-9">
          <h3 className="letrero-seco text-[clamp(1.3rem,2.6vw,1.7rem)] text-rotulo">
            {brand.trust.title}
          </h3>
          <div className="mt-7 grid gap-8 sm:grid-cols-2">
            {privacidad.map((t) => (
              <div key={t.title} className="grid grid-cols-[auto_1fr] gap-x-4">
                <Icono
                  nombre={t.icon}
                  size={28}
                  className="mt-0.5 text-sangre"
                  strokeWidth={1.8}
                />
                <div>
                  <h4 className="letrero-seco text-[1.08rem] text-rotulo">
                    {t.title}
                  </h4>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-tinta-suave">
                    {t.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
