"use client";

import { MessageCircle } from "lucide-react";
import { brand } from "@/config/brand";

export default function WhatsAppFloat() {
  return (
    <a
      href={brand.contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 border-2 border-oro px-4 py-3 font-semibold tracking-wide text-lamina transition-transform duration-200 hover:translate-x-0.5 hover:translate-y-0.5 sm:right-7 sm:bottom-7"
      style={{
        backgroundColor: "#128c4a",
        boxShadow: "4px 4px 0 rgba(11,37,69,0.45)",
      }}
    >
      <MessageCircle size={20} strokeWidth={2.4} aria-hidden="true" />
      <span className="hidden text-[0.88rem] sm:inline">Escríbenos</span>
    </a>
  );
}
