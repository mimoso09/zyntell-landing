import { Plus } from "lucide-react";
import { brand } from "@/config/brand";

export default function FAQ() {
  return (
    <section className="border-b border-linea bg-nube">
      <div className="mx-auto w-full max-w-[62rem] px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="tecnica text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.08] font-extrabold text-slate">
          Preguntas
        </h2>

        <div className="mt-11 overflow-hidden rounded-xl border border-linea bg-papel">
          {brand.faq.map((f, i) => (
            <details
              key={f.q}
              className={`group [&_summary::-webkit-details-marker]:hidden ${
                i > 0 ? "border-t border-linea" : ""
              }`}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-6 py-5">
                <h3 className="tecnica text-[1rem] leading-snug font-semibold text-slate sm:text-[1.08rem]">
                  {f.q}
                </h3>
                <Plus
                  size={19}
                  strokeWidth={2.4}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-slate-suave transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[68ch] px-6 pr-12 pb-6 text-[0.98rem] leading-relaxed text-slate-suave">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
