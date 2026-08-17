"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { brand } from "@/config/brand";
import MarcaZyntell from "./MarcaZyntell";

export default function NavbarTec() {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto]);

  return (
    <header className="sticky top-0 z-50 border-b border-linea bg-papel/90 backdrop-blur">
      <nav
        aria-label="Principal"
        className="mx-auto flex w-full max-w-[84rem] items-center gap-8 px-5 py-3.5 sm:px-8"
      >
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-2.5"
          onClick={() => setAbierto(false)}
        >
          <MarcaZyntell size={30} />
          <span className="tecnica text-[1.12rem] font-extrabold text-slate">
            {brand.name}
          </span>
        </a>

        <ul className="ml-auto hidden items-center gap-7 lg:flex">
          {brand.nav
            .filter((i) => i.href !== "#inicio" && i.href !== "#contacto")
            .map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[0.9rem] font-medium text-slate-suave transition-colors hover:text-rotulo"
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
          className="boton-tec ml-auto hidden !px-4 !py-2 !text-[0.87rem] lg:ml-0 lg:inline-flex"
        >
          {brand.hero.cta1}
        </a>

        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          className="ml-auto shrink-0 rounded-md border border-linea p-2 text-slate lg:hidden"
        >
          {abierto ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {abierto && (
        <div className="border-t border-linea bg-papel lg:hidden">
          <ul className="mx-auto flex w-full max-w-[84rem] flex-col px-5 py-2 sm:px-8">
            {brand.nav
              .filter((i) => i.href !== "#contacto")
              .map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setAbierto(false)}
                    className="block border-b border-linea py-3.5 text-[0.95rem] font-medium text-slate"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
          </ul>
          <div className="mx-auto w-full max-w-[84rem] px-5 pt-3 pb-5 sm:px-8">
            <a
              href={brand.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setAbierto(false)}
              className="boton-tec w-full"
            >
              {brand.hero.cta1}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
