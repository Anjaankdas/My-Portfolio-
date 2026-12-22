import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Now } from "@/components/Now";
import { Achievements } from "@/components/Achievements";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/Contact";
import { ChatBotLazy } from "@/components/ChatBotLazy";
import { getContent } from "@/lib/content";

export default function Home() {
  const { profile, navLinks, settings } = getContent();
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-signalstrong focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar navLinks={navLinks} profile={profile} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Now />
        <Achievements />
        <Section id="contact" index="07" label="Contact" title="Get in touch">
          <ContactForm profile={profile} />
        </Section>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-muted sm:flex-row sm:px-6">
          <span>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </span>
          <span>Built with Next.js &amp; TypeScript · Hosted on Cloudflare</span>
        </div>
      </footer>
      <ChatBotLazy greeting={settings.chatbot.greeting} suggestions={settings.chatbot.suggestions} />
    </>
  );
}
