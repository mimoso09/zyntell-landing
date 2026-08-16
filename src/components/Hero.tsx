import { ArrowRight, ChevronDown } from "lucide-react";
import { brand } from "@/config/brand";
import AgenteEnVivo from "./AgenteEnVivo";

/* La entrada del hero es CSS, no JavaScript: este es el único viewport que
   el visitante ve antes de que el bundle termine de hidratar.              */
const paso = (i: number) => ({ animationDelay: `${i * 0.085}s` });

export default function Hero() {
  const [primera, segunda] = brand.hero.rotulo;

  return (
    <section id="inicio" className="relative">
      {/* La fachada sangra de borde a borde: lámina entre cantos remachados */}
      <div className="canto" aria-hidden="true" />

      <div className="fachada">
        <div className="mx-auto grid w-full max-w-[88rem] items-center gap-10 px-5 pt-12 pb-14 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:pt-16 lg:pb-16">
          {/* El rótulo, montado en su tablero: no letras sueltas sobre el muro */}
          <div>
            <div
              className="esquinas revela relative border-[3px] border-rotulo bg-lamina px-6 py-8 sm:px-9 sm:py-10"
              style={{
                ...paso(0),
                boxShadow: "0 0 0 5px var(--color-oro), 0 0 0 8px var(--color-rotulo)",
              }}
            >
              <span className="pincel block text-[clamp(1.5rem,4vw,2.4rem)]">
                Tu negocio,
              </span>
              <h1 className="letrero mt-1 text-[clamp(2.9rem,9vw,6.6rem)]">
                <span className="block">{primera}</span>
                <span className="block">{segunda}</span>
              </h1>
              <div className="mt-6 flex items-center gap-4">
                <span className="colgante">
                  <span className="foco h-2 w-2 rounded-full bg-oro" />
                  ABIERTO 24/7
                </span>
                <span className="h-1 flex-1 bg-oro" aria-hidden="true" />
              </div>
            </div>

            <p
              className="revela mt-7 max-w-[34rem] text-[1.3rem] leading-snug font-medium text-tinta"
              style={paso(2)}
            >
              {brand.hero.headline}.
            </p>

            <p
              className="revela mt-4 max-w-[36rem] text-[1.02rem] leading-relaxed text-tinta-suave"
              style={paso(3)}
            >
              {brand.hero.subheadline}
            </p>

            <div
              className="revela mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={paso(4)}
            >
              <a
                href={brand.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="boton-pintado"
              >
                {brand.hero.cta1}
                <ArrowRight size={17} strokeWidth={2.5} aria-hidden="true" />
              </a>
              <a href="#como-funciona" className="boton-borde">
                {brand.hero.cta2}
                <ChevronDown size={17} strokeWidth={2.5} aria-hidden="true" />
              </a>
            </div>

            <p
              className="revela mt-7 text-[0.82rem] font-semibold tracking-[0.14em] text-rotulo uppercase"
              style={paso(5)}
            >
              {brand.hero.respaldo}
            </p>
          </div>

          {/* El agente va montado en la fachada, como la vitrina del local */}
          <div className="revela lg:pl-2" style={paso(3)}>
            <AgenteEnVivo />
          </div>
        </div>
      </div>

      <div className="canto" aria-hidden="true" />
    </section>
  );
}
