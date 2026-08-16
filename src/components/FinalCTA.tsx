import { ArrowRight } from "lucide-react";
import { brand } from "@/config/brand";

export default function FinalCTA() {
  const { title, subtitle, cta } = brand.finalCta;

  return (
    <section
      id="contacto"
      className="luz-lamina relative overflow-hidden border-y-4 border-oro"
      style={{ backgroundColor: "#c4392b" }}
    >
      <div className="relative z-10 mx-auto w-full max-w-[76rem] px-5 py-24 sm:px-8 lg:py-32">
        <span className="pincel-claro block text-[clamp(1.6rem,4vw,2.6rem)]">
          ¿Empezamos?
        </span>
        <h2
          className="letrero-seco mt-2 max-w-[16ch] text-[clamp(2.4rem,7vw,5.4rem)] text-lamina"
          style={{ textShadow: "0.045em 0.045em 0 #e4b62c, 0.095em 0.095em 0 #7d2018" }}
        >
          {title}
        </h2>

        <p className="mt-9 max-w-[52ch] text-[1.15rem] leading-relaxed text-lamina">
          {subtitle}
        </p>

        <div className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={brand.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border-2 border-oro-hondo bg-oro px-8 py-4 font-semibold tracking-wide text-tinta transition-transform duration-200 hover:translate-x-0.5 hover:translate-y-0.5"
            style={{ boxShadow: "5px 5px 0 rgba(125,32,24,0.45)" }}
          >
            {cta}
            <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${brand.contact.email}`}
            className="inline-flex items-center justify-center gap-2 border-2 border-lamina px-8 py-4 font-semibold tracking-wide text-lamina transition-colors hover:bg-lamina hover:text-sangre"
          >
            {brand.contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}
