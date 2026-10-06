import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import NigeriaMarketEntry from "@/components/NigeriaMarketEntry";
import WhyDanchys from "@/components/WhyDanchys";
import Process from "@/components/Process";
import Trust from "@/components/Trust";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services />
        <NigeriaMarketEntry />
        <WhyDanchys />
        <Process />
        <Trust />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
