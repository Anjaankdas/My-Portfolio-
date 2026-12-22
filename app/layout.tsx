import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import { getContent, SITE_URL } from "@/lib/content";
import "./globals.css";

const siteUrl = SITE_URL;

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getContent();
  return {
    metadataBase: new URL(siteUrl),
    alternates: { canonical: "/" },
    title: `${profile.name} — ${profile.headline}`,
    description: `${profile.name} is a ${profile.headline}. ${profile.tagline}`,
    keywords: [
      profile.name,
      "Software Engineer",
      "Backend Developer",
      "Cloud Computing",
      "AI-Powered Software Systems",
      "Full-Stack Developer",
      "Bangladesh",
    ],
    authors: [{ name: profile.name }],
    openGraph: {
      title: `${profile.name} — ${profile.headline}`,
      description: profile.tagline,
      url: siteUrl,
      siteName: profile.name,
      type: "website",
    },
    twitter: { card: "summary_large_image", title: `${profile.name} — ${profile.headline}`, description: profile.tagline },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a1220" },
    { media: "(prefers-color-scheme: light)", color: "#f7f9fc" },
  ],
};

// Theme: previously chosen theme, otherwise formal navy dark
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.setAttribute('data-theme','light')}}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await getContent();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.headline,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin].filter(Boolean),
    alumniOf: profile.education.institution,
    knowsAbout: [
      "Software Engineering",
      "Backend Development",
      "Cloud Computing",
      "AWS",
      "AI-Powered Software Systems",
      "Full-Stack Development",
    ],
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
