import type { Metadata } from "next";
import {
  Archivo,
  Bungee,
  JetBrains_Mono,
  Manrope,
  Yellowtail,
} from "next/font/google";
import "./globals.css";
import { brand } from "@/config/brand";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const bungee = Bungee({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bungee",
  display: "swap",
});

/* Segunda voz del rotulista: el pincel cursivo que acompaña al palo gordo.
   Yellowtail está modelada sobre la rotulación a pincel de los años 30-40. */
const pincel = Yellowtail({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pincel",
  display: "swap",
});

/* Mundo técnico: geométrica precisa para titulares y monoespaciada de
   herramientas de desarrollo para etiquetas, medidas y estados. */
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-tecnica",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const CONTRATO = `<!--
THESIS: Zyntell es el letrero pintado del propio negocio, no otra landing de IA. Refusa el hero centrado con degradado, glass y mockup flotante.
OWN-WORLD: Lamina crema, azul rotulo, oro y rojo; letra de rotulista con filete y sombra maciza; bandas pintadas de borde a borde, nunca rejillas de tarjetas iguales.
STORY: El dueno reconoce su propia fachada, ve al agente contestando de verdad, y escribe por WhatsApp.
FIRST VIEWPORT: Fachada rotulada a todo lo ancho, SIEMPRE ABIERTO en letra con filete y sombra sobre lamina; a la derecha el agente contestando en vivo; el CTA pintado abajo a la izquierda.
FORM: Rotulacion comercial mexicana; candidato 1 de 7; seed 56205077.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

export const metadata: Metadata = {
  title: `${brand.name} — ${brand.tagline}`,
  description: brand.description,
  keywords: [
    "automatización WhatsApp",
    "asistente IA",
    "bot WhatsApp negocio",
    "agenda citas IA",
    "dashboard WhatsApp",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${archivo.variable} ${bungee.variable} ${pincel.variable} ${manrope.variable} ${mono.variable}`}
    >
      <body>
        <div hidden dangerouslySetInnerHTML={{ __html: CONTRATO }} />
        {children}
      </body>
    </html>
  );
}
