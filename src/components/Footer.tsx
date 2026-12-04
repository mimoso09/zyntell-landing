import { Mail, MessageCircle } from "lucide-react";
import { brand } from "@/config/brand";
import MarcaZyntell from "./MarcaZyntell";

export default function Footer() {
  return (
    <footer className="border-t border-linea bg-nube">
      <div className="mx-auto w-full max-w-[84rem] px-5 py-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <MarcaZyntell size={32} />
              <span className="tecnica text-[1.18rem] font-extrabold text-slate">
                {brand.name}
              </span>
            </div>
            <p className="mt-4 max-w-[38ch] text-[0.94rem] leading-relaxed text-slate-suave">
              {brand.description}
            </p>
          </div>

          <nav aria-label="Secciones">
            <h2 className="mono text-[0.7rem] tracking-[0.12em] text-slate-suave uppercase">
              Secciones
            </h2>
            <ul className="mt-4 space-y-2.5">
              {brand.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={`/${item.href}`}
                    className="text-[0.92rem] text-slate-suave transition-colors hover:text-rotulo"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mono text-[0.7rem] tracking-[0.12em] text-slate-suave uppercase">
              Contacto
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={brand.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[0.92rem] text-slate-suave transition-colors hover:text-rotulo"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brand.contact.email}`}
                  className="inline-flex items-center gap-2.5 text-[0.92rem] text-slate-suave transition-colors hover:text-rotulo"
                >
                  <Mail size={16} aria-hidden="true" />
                  {brand.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-linea pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.84rem] text-slate-suave">
            © {new Date().getFullYear()} {brand.name}. Todos los derechos
            reservados.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="/privacidad"
              className="text-[0.84rem] text-slate-suave transition-colors hover:text-rotulo"
            >
              Aviso de privacidad
            </a>
            <p className="mono text-[0.8rem] text-slate-suave">
              Hecho en México
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
