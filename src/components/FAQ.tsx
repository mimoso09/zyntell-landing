import { Plus } from "lucide-react";
import { brand } from "@/config/brand";

export default function FAQ() {
  return (
    <section className="lamina">
      <div className="mx-auto w-full max-w-[62rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2
          className="letrero text-[clamp(2.1rem,5.4vw,4rem)]"
        >
          Preguntas
        </h2>

        <div className="mt-12 border-t-2 border-rotulo/25">
          {brand.faq.map((f) => (
            <details
              key={f.q}
              className="group border-b-2 border-rotulo/25 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6">
                <h3 className="letrero-seco text-[1.06rem] leading-snug text-rotulo sm:text-[1.16rem]">
                  {f.q}
                </h3>
                <Plus
                  size={22}
                  strokeWidth={2.5}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-sangre transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[68ch] pr-10 pb-7 text-[1rem] leading-relaxed text-tinta-suave">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
