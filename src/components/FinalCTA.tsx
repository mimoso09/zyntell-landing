import { ArrowRight, Mail } from "lucide-react";
import { brand } from "@/config/brand";

export default function FinalCTA() {
  const { title, subtitle, cta } = brand.finalCta;

  return (
    <section id="contacto" className="bg-rotulo">
      <div className="mx-auto w-full max-w-[76rem] px-5 py-24 sm:px-8 lg:py-32">
        <p className="mono flex items-center gap-2.5 text-[0.76rem] tracking-[0.14em] text-oro uppercase">
          <span className="latido inline-block h-2 w-2 rounded-full bg-exito" />
          Listo para empezar
        </p>

        <h2 className="tecnica mt-6 max-w-[18ch] text-[clamp(2.2rem,5.4vw,4rem)] leading-[1.06] font-extrabold text-white">
          {title}
        </h2>

        <p className="mt-6 max-w-[52ch] text-[1.1rem] leading-relaxed text-white/75">
          {subtitle}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={brand.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-white px-7 py-3.5 font-semibold text-rotulo transition-transform duration-200 hover:-translate-y-0.5"
          >
            {cta}
            <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${brand.contact.email}`}
            className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/30 px-7 py-3.5 font-medium text-white transition-colors hover:bg-white/10"
          >
            <Mail size={17} aria-hidden="true" />
            {brand.contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}
