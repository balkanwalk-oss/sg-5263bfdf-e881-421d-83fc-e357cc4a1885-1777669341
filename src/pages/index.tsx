import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Directions } from "@/components/Directions";
import { Projects } from "@/components/Projects";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Directions />
        <Projects />
      </main>
      <Footer />
    </>
  );
}