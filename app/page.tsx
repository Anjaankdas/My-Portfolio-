import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Achievements } from "@/components/Achievements";
import { Section } from "@/components/Section";
import { DesignGallery } from "@/components/DesignWork";
import { ContactForm } from "@/components/Contact";
import { ChatBot } from "@/components/ChatBot";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-signal focus:px-3 focus:py-2 focus:text-[var(--bg)]"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Section
          id="design"
          index="06"
          label="Design Portfolio"
          title="Visual & graphic design"
          intro="Selected social media creatives, banners, and branding work — kept separate from my core software engineering practice."
        >
          <DesignGallery />
        </Section>
        <Section id="contact" index="07" label="Contact" title="Get in touch">
          <ContactForm />
        </Section>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 font-mono text-xs text-muted sm:flex-row sm:px-6">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Built with Next.js &amp; TypeScript</span>
        </div>
      </footer>
      <ChatBot />
    </>
  );
}
