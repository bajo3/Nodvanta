import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DemoLab from "@/components/DemoLab";
import Solutions from "@/components/Solutions";
import Projects from "@/components/Projects";
import Narrative from "@/components/Narrative";
import Stats from "@/components/Stats";
import CtaFinal from "@/components/CtaFinal";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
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
