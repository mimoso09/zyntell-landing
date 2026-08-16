import { brand } from "@/config/brand";
import Icono from "./Icono";

export default function Trust() {
  const { title, subtitle, items } = brand.trust;

  return (
    <section className="tabla-azul border-y-4 border-oro">
      <div className="mx-auto w-full max-w-[82rem] gap-14 px-5 py-20 sm:px-8 lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:py-28">
        {/* La columna llena su alto: antes dejaba ~500px de azul vacío */}
        <div className="lg:flex lg:h-full lg:flex-col">
          <h2 className="letrero-claro max-w-[14ch] text-[clamp(2.1rem,5vw,3.5rem)]">
            {title}
          </h2>
          <p className="mt-7 max-w-[42ch] text-[1.04rem] leading-relaxed text-oro">
            {subtitle}
          </p>

          <div className="mt-10 border-t-2 border-oro/35 pt-8 lg:mt-auto">
            <p className="letrero-seco max-w-[20ch] text-[1.24rem] leading-snug text-lamina">
              Si algo no te cuadra, lo hablamos antes de firmar nada.
            </p>
            <a
              href={brand.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="boton-pintado mt-6"
            >
              Preguntar por WhatsApp
            </a>
          </div>
        </div>

        <ul className="mt-14 border-t-2 border-oro/35 lg:mt-0">
          {items.map((t) => (
            <li
              key={t.title}
              className="grid grid-cols-[auto_1fr] gap-x-5 border-b-2 border-oro/35 py-7"
            >
              <Icono
                nombre={t.icon}
                size={28}
                className="mt-0.5 text-oro"
                strokeWidth={1.8}
              />
              <div>
                <h3 className="letrero-seco text-[1.12rem] text-lamina">
                  {t.title}
                </h3>
                <p className="mt-2.5 max-w-[58ch] text-[0.97rem] leading-relaxed text-lamina/80">
                  {t.desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
