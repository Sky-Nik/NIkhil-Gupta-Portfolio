import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/hero/Hero";
import { IntroVideo } from "@/components/sections/IntroVideo";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { RevealObserver, SmoothScroll } from "@/lib/scroll";

// ponytail: no Certifications section — the résumé lists none (rule: no data → no section).
export default function Page() {
  return (
    <>
      <SmoothScroll />
      <RevealObserver />
      <a className="skip" href="#about">Skip to content</a>
      <Navigation />
      <main>
        <Hero />
        <IntroVideo />
        <About />
        <Skills />
        <Work />
        <Experience />
        <Achievements />
        <Contact />
      </main>
    </>
  );
}
