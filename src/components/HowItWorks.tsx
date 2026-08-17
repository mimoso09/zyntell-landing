import { brand } from "@/config/brand";

export default function HowItWorks() {
  const { title, subtitle, steps } = brand.howItWorks;

  return (
    <section id="como-funciona" className="border-b border-linea bg-papel">
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="tecnica text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.08] font-extrabold text-slate">
          {title}
        </h2>
        <p className="mt-5 max-w-[52ch] text-[1.06rem] leading-relaxed text-slate-suave">
          {subtitle}
        </p>

        {/* Riel de proceso: aquí la secuencia sí es información */}
        <ol className="relative mt-14 pl-12 sm:pl-16">
          <div
            className="absolute top-3 bottom-3 left-[1.15rem] w-px bg-linea sm:left-[1.65rem]"
            aria-hidden="true"
          />
          {steps.map((p) => (
            <li key={p.number} className="relative pb-10 last:pb-0">
              <span
                className="mono absolute top-0 -left-12 flex h-9 w-9 items-center justify-center rounded-lg border border-linea bg-papel text-[0.78rem] font-medium text-rotulo sm:-left-16 sm:h-11 sm:w-11 sm:text-[0.85rem]"
                aria-hidden="true"
              >
                {p.number}
              </span>
              <div className="lg:grid lg:grid-cols-[24rem_1fr] lg:items-start lg:gap-12">
                <h3 className="tecnica text-[clamp(1.1rem,2vw,1.35rem)] font-semibold text-slate">
                  {p.title}
                </h3>
                <p className="mt-2 text-[1rem] leading-relaxed text-slate-suave lg:mt-0">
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
