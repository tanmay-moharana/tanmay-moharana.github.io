import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import PatentsResearch from "@/components/PatentsResearch";
import HonorsAwards from "@/components/HonorsAwards";
import Projects from "@/components/Projects";
import Navigation from "@/components/Navigation";
import Recommendations from "@/components/Recommendations";
import ContactHeader from "@/components/ContactHeader";
import AmbientBackground from "@/components/AmbientBackground";
import ScrollProgress from "@/components/ScrollProgress";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <main className="bg-transparent text-[#1a1a2e] dark:text-white min-h-screen selection:bg-black/10 dark:selection:bg-white/30 font-sans">
      <AmbientBackground />
      <ScrollProgress />
      <Navigation />
      <ContactHeader />
      

      <div id="hero" className="relative">
        <ScrollyCanvas />
        <Overlay />
      </div>

      <div id="about">
        <About />
      </div>
      <div id="skills">
        <Skills />
      </div>
      <div id="experience">
        <Experience />
      </div>
      <div id="research">
        <PatentsResearch />
      </div>
      <div id="awards">
        <HonorsAwards />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <div id="recommendations">
        <Recommendations />
      </div>

      <SiteFooter />
    </main>
  );
}
