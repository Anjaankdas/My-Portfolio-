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
import { getSession } from "@/lib/auth";

// Published content comes from D1; render per-request so admin
// publishes (and ?preview=1 drafts for the signed-in admin) show at once.
export const dynamic = "force-dynamic";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const { preview } = await searchParams;
  const previewing = preview === "1" && (await getSession()) !== null;
  const content = await getContent({ preview: previewing });
  const { profile, navLinks, settings } = content;
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-signalstrong focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      {previewing && (
        <div className="fixed inset-x-0 top-0 z-[60] bg-amber px-4 py-2 text-center text-sm font-semibold text-black">
          Draft preview — visitors see the published version.{" "}
          <a href="/admin" className="underline">Back to admin</a>
        </div>
      )}
      <Navbar navLinks={navLinks} profile={profile} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Experience experience={content.experience} />
        <Projects projects={content.projects} />
        <Skills skills={content.skills} />
        <Now items={content.nowItems} nowUpdated={settings.nowUpdated} />
        <Achievements achievements={content.achievements} certifications={content.certifications} />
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
