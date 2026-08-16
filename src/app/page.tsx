import WhatsAppFloat from "@/components/WhatsAppFloat";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DemoChat from "@/components/DemoChat";
import Problems from "@/components/Problems";
import Services from "@/components/Services";
import Solutions from "@/components/Solutions";
import HowItWorks from "@/components/HowItWorks";
import UseCases from "@/components/UseCases";
import Benefits from "@/components/Benefits";
import Trust from "@/components/Trust";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <WhatsAppFloat />
      <Navbar />
      <main>
        <Hero />
        {/* La objeción #1 es "el bot va a atender mal". La demostración que la
            derriba —incluido el caso donde la IA escala a un humano— va
            inmediatamente bajo el primer viewport, no cuatro pantallas abajo. */}
        <DemoChat />
        <Problems />
        <Services />
        <Solutions />
        <HowItWorks />
        <UseCases />
        <Benefits />
        <Trust />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
