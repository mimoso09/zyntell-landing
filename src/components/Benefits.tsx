import { brand } from "@/config/brand";

export default function Benefits() {
  const { title, subtitle, nota, items } = brand.benefits;

  return (
    <section className="lamina">
      <div className="mx-auto w-full max-w-[76rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2
          className="letrero max-w-[18ch] text-[clamp(2.1rem,5.4vw,4rem)]"
        >
          {title}
        </h2>
        <p className="mt-7 max-w-[58ch] text-[1.06rem] leading-relaxed text-tinta-suave">
          {subtitle}
        </p>

        {/* Un libro de cuentas, no un tablero de estadísticas infladas */}
        <dl className="mt-14 border-t-2 border-rotulo/25">
          {items.map((b) => (
            <div
              key={b.label}
              className="grid grid-cols-1 items-baseline gap-x-8 gap-y-2 border-b-2 border-rotulo/25 py-7 sm:grid-cols-[8.5rem_1fr]"
            >
              <dt className="letrero-seco cifras text-[clamp(1.9rem,4vw,2.7rem)] text-sangre">
                {b.metric}
              </dt>
              <dd>
                <p className="letrero-seco text-[1.08rem] text-rotulo">
                  {b.label}
                  {b.estimado && (
                    <span className="ml-2.5 inline-block border border-tinta-suave px-1.5 py-0.5 align-middle text-[0.56rem] font-bold tracking-[0.12em] text-tinta-suave uppercase">
                      Estimación
                    </span>
                  )}
                </p>
                <p className="mt-2.5 max-w-[64ch] text-[1rem] leading-relaxed text-tinta-suave">
                  {b.desc}
                </p>
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 max-w-[62ch] text-[0.82rem] leading-relaxed text-tinta-suave">
          {nota}
        </p>
      </div>
    </section>
  );
}
