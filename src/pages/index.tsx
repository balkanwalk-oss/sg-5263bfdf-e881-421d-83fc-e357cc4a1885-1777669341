import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Directions } from "@/components/Directions";
import { Projects } from "@/components/Projects";
import { Expertise } from "@/components/Expertise";
import { Media } from "@/components/Media";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Directions />
        <Projects />
        <Expertise />
        <Media />
        <Education />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}