import Experience from "@/components/experience/Experience";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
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
        <Work />
        <Skills />
        <Projects />
        <Terminal />
        <Contact />
      </main>
    </>
  );
}
