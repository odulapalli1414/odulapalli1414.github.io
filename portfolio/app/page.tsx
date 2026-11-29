import Experience from "@/components/experience/Experience";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ExperienceSection from "@/components/ExperienceSection";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Publication from "@/components/Publication";
import Community from "@/components/Community";
// import Projects from "@/components/Projects";
import Terminal from "@/components/Terminal";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Experience />
      <Nav />
      <main>
        <Hero />
        <About />
        <ExperienceSection />
        <Skills />
        <Education />
        <Publication />
        <Community />
        {/* Hidden until there is a side project to feature. To bring it back, uncomment this
            and add { id: "projects", label: "Projects" } to lib/scenes.ts. */}
        {/* <Projects /> */}
        <Terminal />
        <Contact />
      </main>
    </>
  );
}
