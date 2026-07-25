import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DemoLab from "@/components/DemoLab";
import Solutions from "@/components/Solutions";
import Projects from "@/components/Projects";
import Narrative from "@/components/Narrative";
import Stats from "@/components/Stats";
import CtaFinal from "@/components/CtaFinal";
import Footer from "@/components/Footer";
import SiteFx from "@/components/SiteFx";

export default function Home() {
  return (
    <>
      <SiteFx />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <DemoLab />
        <Solutions />
        <Projects />
        <Narrative />
        <Stats />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
