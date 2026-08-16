import { brand } from "@/config/brand";
import Icono from "./Icono";

export default function Problems() {
  const { title, subtitle, items } = brand.problems;

  return (
    <section className="tabla-azul relative border-y-4 border-oro">
      <div className="mx-auto w-full max-w-[88rem] px-5 py-20 sm:px-8 lg:py-28">
        <div>
          <h2 className="letrero-claro max-w-[18ch] text-[clamp(2.1rem,5.4vw,4rem)]">
            {title}
          </h2>
          <p className="mt-6 max-w-[46ch] text-[1.15rem] leading-relaxed text-oro">
            {subtitle}
          </p>
        </div>

        {/* Cuatro pérdidas, separadas por filetes: un tablero, no tarjetas */}
        <div className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p, i) => (
            <div
              key={p.title}
              className={
                i > 0
                  ? "border-t-2 border-oro/35 pt-8 sm:border-t-0 sm:pt-0 lg:border-l-2 lg:pl-10 sm:[&:nth-child(odd)]:border-l-0 sm:[&:nth-child(odd)]:pl-0 lg:[&:nth-child(odd)]:border-l-2 lg:[&:nth-child(odd)]:pl-10"
                  : ""
              }
            >
              <Icono nombre={p.icon} size={30} className="text-oro" strokeWidth={1.8} />
              <h3 className="letrero-seco mt-5 text-[1.1rem] text-lamina">
                {p.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-lamina/80">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
