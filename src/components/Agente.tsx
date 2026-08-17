import { brand } from "@/config/brand";
import Icono from "./Icono";

/* Sección del agente: funde el dolor (Problemas), la solución (Soluciones) y
   la garantía (Confianza) en una narrativa, sin repetir dashboard ni control
   humano en dos sitios. */

export default function Agente() {
  const dolores = brand.problems.items;
  const capacidades = brand.solutions.items;
  // Solo privacidad que no repite a las capacidades: base aislada y tu número.
  const privacidad = brand.trust.items.filter((t) =>
    ["Database", "Smartphone"].includes(t.icon),
  );

  return (
    <section id="soluciones" className="border-b border-linea bg-papel">
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 lg:py-28">
        {/* Dolor */}
        <h2 className="tecnica max-w-[20ch] text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.08] font-extrabold text-slate">
          {brand.problems.title}
        </h2>
        <p className="mt-5 max-w-[54ch] text-[1.06rem] leading-relaxed text-slate-suave">
          {brand.problems.subtitle}
        </p>
        <ul className="mt-7 flex flex-wrap gap-2.5">
          {dolores.map((d) => (
            <li
              key={d.title}
              className="flex items-center gap-2 rounded-lg border border-linea bg-nube px-3.5 py-2 text-[0.9rem] font-medium text-slate"
            >
              <Icono
                nombre={d.icon}
                size={16}
                className="text-slate-suave"
                strokeWidth={2}
              />
              {d.title}
            </li>
          ))}
        </ul>

        {/* Solución: capacidades en tarjetas técnicas */}
        <h3 className="tecnica mt-16 max-w-[24ch] text-[clamp(1.5rem,3vw,2.15rem)] leading-tight font-bold text-slate">
          {brand.solutions.title}
        </h3>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {capacidades.map((s) => (
            <div key={s.title} className="tarjeta-tec p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-rotulo/20 bg-azul-tenue">
                <Icono
                  nombre={s.icon}
                  size={19}
                  strokeWidth={2}
                  className="text-rotulo"
                />
              </span>
              <h4 className="tecnica mt-4 text-[1.08rem] font-semibold text-slate">
                {s.title}
              </h4>
              <p className="mt-2 max-w-[46ch] text-[0.94rem] leading-relaxed text-slate-suave">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Es tuyo */}
        <div className="mt-12 rounded-xl border border-linea bg-nube p-7 sm:p-9">
          <h3 className="tecnica text-[clamp(1.3rem,2.6vw,1.75rem)] font-bold text-slate">
            {brand.trust.title}
          </h3>
          <div className="mt-7 grid gap-7 sm:grid-cols-2">
            {privacidad.map((t) => (
              <div key={t.title} className="grid grid-cols-[auto_1fr] gap-x-4">
                <Icono
                  nombre={t.icon}
                  size={22}
                  className="mt-0.5 text-exito"
                  strokeWidth={2}
                />
                <div>
                  <h4 className="tecnica text-[1rem] font-semibold text-slate">
                    {t.title}
                  </h4>
                  <p className="mt-1.5 text-[0.92rem] leading-relaxed text-slate-suave">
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
