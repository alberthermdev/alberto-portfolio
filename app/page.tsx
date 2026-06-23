import { Header } from "@/presentation/layouts/header";
import { Footer } from "@/presentation/layouts/footer";
import { Hero } from "@/presentation/sections/hero";
import { About } from "@/presentation/sections/about";
import { Skills } from "@/presentation/sections/skills";
import { Projects } from "@/presentation/sections/projects";
import { Experience } from "@/presentation/sections/experience";
import { Achievements } from "@/presentation/sections/achievements";
import { Learning } from "@/presentation/sections/learning";
import { Contact } from "@/presentation/sections/contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Learning />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
