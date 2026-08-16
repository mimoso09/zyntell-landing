import { Mail, MessageCircle } from "lucide-react";
import { brand } from "@/config/brand";
import MarcaZyntell from "./MarcaZyntell";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0b2545" }}>
      <div className="mx-auto w-full max-w-[88rem] px-5 py-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <MarcaZyntell size={44} />
              <span className="letrero-seco text-[1.35rem] text-lamina">
                {brand.name}
              </span>
            </div>
            <p className="mt-5 max-w-[38ch] text-[0.95rem] leading-relaxed text-lamina/70">
              {brand.description}
            </p>
          </div>

          <nav aria-label="Secciones">
            <h2 className="text-[0.68rem] font-bold tracking-[0.16em] text-oro uppercase">
              Secciones
            </h2>
            <ul className="mt-5 space-y-2.5">
              {brand.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[0.93rem] text-lamina/75 transition-colors hover:text-oro"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.68rem] font-bold tracking-[0.16em] text-oro uppercase">
              Contacto
            </h2>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a
                  href={brand.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[0.93rem] text-lamina/75 transition-colors hover:text-oro"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brand.contact.email}`}
                  className="inline-flex items-center gap-2.5 text-[0.93rem] text-lamina/75 transition-colors hover:text-oro"
                >
                  <Mail size={16} aria-hidden="true" />
                  {brand.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t-2 border-oro/30 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.82rem] text-lamina/60">
            © {new Date().getFullYear()} {brand.name}. Todos los derechos
            reservados.
          </p>
          <p className="text-[0.82rem] text-lamina/60">
            Hecho en México · {brand.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
