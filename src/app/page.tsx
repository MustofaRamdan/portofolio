import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { CommandMenu } from "@/components/CommandMenu";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TechMarquee } from "@/components/TechMarquee";
import { Projects } from "@/components/Projects";
import { Timeline } from "@/components/Timeline";
import { TechStack } from "@/components/TechStack";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <AmbientBackdrop />
      <ScrollProgress />
      <CommandMenu />
      <Navbar />
      <main id="main-content" className="mx-auto w-full max-w-5xl px-5 sm:px-6">
        <Hero />
        <TechMarquee />
        <Projects />
        <Timeline />
        <TechStack />
        <Contact />
      </main>
    </>
  );
}
