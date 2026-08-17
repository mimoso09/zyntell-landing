import WhatsAppFloat from "@/components/WhatsAppFloat";
import NavbarTec from "@/components/NavbarTec";
import HeroTec from "@/components/HeroTec";
import DemoChat from "@/components/DemoChat";
import Agente from "@/components/Agente";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import UseCases from "@/components/UseCases";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <WhatsAppFloat />
      <NavbarTec />
      <main>
        <HeroTec />
        {/* Prueba primero: derriba "el bot atiende mal" antes de explicar nada */}
        <DemoChat />
        {/* Dolor → solución → es tuyo, todo el agente en una sección */}
        <Agente />
        {/* La amplitud: IA para todo el negocio, no solo el bot */}
        <Services />
        <HowItWorks />
        <UseCases />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
