import { brand } from "@/config/brand";

export default function HowItWorks() {
  const { title, subtitle, steps } = brand.howItWorks;

  return (
    <section id="como-funciona" className="muro border-t-4 border-rotulo">
      <div className="mx-auto w-full max-w-[82rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2
          className="letrero text-[clamp(2.1rem,5.4vw,4rem)]"
        >
          {title}
        </h2>
        <p className="mt-7 max-w-[50ch] text-[1.06rem] leading-relaxed text-tinta-suave">
          {subtitle}
        </p>

        {/* Riel de oro: aquí la secuencia sí es información */}
        <ol className="relative mt-16 pl-14 sm:pl-20">
          <div
            className="absolute top-2 bottom-2 left-[1.65rem] w-1 bg-oro sm:left-[2.4rem]"
            aria-hidden="true"
          />
          {steps.map((p) => (
            <li
              key={p.number}
              className="relative pb-12 last:pb-0"
            >
              <span
                className="letrero-seco cifras absolute top-0 -left-14 flex h-14 w-14 items-center justify-center border-[3px] border-rotulo bg-lamina text-[1rem] text-rotulo sm:-left-20 sm:h-16 sm:w-16 sm:text-[1.15rem]"
                aria-hidden="true"
              >
                {p.number}
              </span>
              {/* items-start y columna más ancha: con baseline y 20rem los
                  títulos partían en dos líneas y arrancaban a distinta altura
                  que su descripción en las cuatro filas. */}
              <div className="lg:grid lg:grid-cols-[27rem_1fr] lg:items-start lg:gap-12">
                <h3 className="letrero-seco text-[clamp(1.15rem,2vw,1.42rem)] text-tinta">
                  {p.title}
                </h3>
                <p className="mt-3 text-[1.04rem] leading-relaxed text-tinta-suave lg:mt-0">
                  {p.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
