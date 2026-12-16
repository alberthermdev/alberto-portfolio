import { Sidebar } from "@/presentation/layouts/sidebar";
import { Footer } from "@/presentation/layouts/footer";
import { About } from "@/presentation/sections/about";
import { Experience } from "@/presentation/sections/experience";
import { Projects } from "@/presentation/sections/projects";
import { Skills } from "@/presentation/sections/skills";
import { Contact } from "@/presentation/sections/contact";
import { MotionProvider } from "@/presentation/providers/motion-provider";
import { SkipLink } from "@/presentation/components/ui/skip-link";
import { ScrollToTop } from "@/presentation/components/motion/scroll-to-top";

export default function Home() {
  return (
    <MotionProvider>
      <SkipLink />
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 md:px-12 lg:px-24">
        <div className="lg:flex lg:justify-between lg:gap-12">
          <div className="lg:w-[44%]">
            <Sidebar />
          </div>
          <main id="main" className="pt-20 lg:w-[54%] lg:py-24">
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Contact />
            <Footer />
          </main>
        </div>
      </div>
      <ScrollToTop />
    </MotionProvider>
  );
}
