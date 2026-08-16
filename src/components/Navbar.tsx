"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { brand } from "@/config/brand";
import MarcaZyntell from "./MarcaZyntell";

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto]);

  return (
    <header className="tabla-azul sticky top-0 z-50 border-b-4 border-oro">
      <nav
        aria-label="Principal"
        className="mx-auto flex w-full max-w-[88rem] items-center gap-6 px-5 py-3 sm:px-8"
      >
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-2.5"
          onClick={() => setAbierto(false)}
        >
          <MarcaZyntell size={38} />
          <span className="letrero-seco text-[1.18rem] text-lamina">
            {brand.name}
          </span>
        </a>

        <ul className="ml-auto hidden items-center gap-6 lg:flex">
          {brand.nav
            .filter((i) => i.href !== "#inicio" && i.href !== "#contacto")
            .map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[0.76rem] font-semibold tracking-[0.1em] text-lamina/75 uppercase transition-colors hover:text-oro"
                >
                  {item.label}
                </a>
              </li>
            ))}
        </ul>

        <a
          href={brand.contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="placa-oro placa ml-auto hidden shrink-0 lg:ml-0 lg:inline-flex"
        >
          {brand.hero.cta1}
        </a>

        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          className="ml-auto shrink-0 border-2 border-oro p-1.5 text-lamina lg:hidden"
        >
          {abierto ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {abierto && (
        <div className="tabla-azul border-t-2 border-oro/40 lg:hidden">
          <ul className="mx-auto flex w-full max-w-[88rem] flex-col px-5 py-2 sm:px-8">
            {brand.nav
              .filter((i) => i.href !== "#contacto")
              .map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setAbierto(false)}
                    className="block border-b border-lamina/12 py-3 text-[0.9rem] font-semibold tracking-wide text-lamina uppercase"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
          </ul>
          <div className="mx-auto w-full max-w-[88rem] px-5 pt-2 pb-5 sm:px-8">
            <a
              href={brand.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setAbierto(false)}
              className="boton-pintado w-full"
            >
              {brand.hero.cta1}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
