import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import { getContent, resolveSiteUrl } from "@/lib/content";
import "./globals.css";

// SEO: the goal is that searching "Anjan Kumar Das" (or "Anjan Das
// software engineer") surfaces this portfolio. Title/description lead
// with the full name + role + location; JSON-LD below gives Google a
// Person/ProfilePage entity tied to the LinkedIn/GitHub profiles.
export async function generateMetadata(): Promise<Metadata> {
  const { profile, settings } = await getContent();
  const siteUrl = resolveSiteUrl(settings);
  const title = `${profile.name} | ${profile.headline}`;
  const description =
    `${profile.name} (Anjan Das) is a software engineer based in ${profile.location}, ` +
    `specializing in backend development, cloud computing, and AI-powered ` +
    `software systems. View his projects, experience, skills, and CV.`;
  const ogImage = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${profile.name} — ${profile.headline}`,
  };
  // Google Search Console ownership verification (HTML-tag method).
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to the code Search Console
  // gives you; nothing is emitted while it is unset.
  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s | ${profile.name}` },
    description,
    keywords: [
      profile.name,
      "Anjan",
      "Anjan Das",
      "Anjan Das software engineer",
      "Anjan Kumar Das software engineer",
      `${profile.name} portfolio`,
      "Software Engineer Bangladesh",
      "Backend Developer",
      "Cloud Computing",
      "AWS",
      "Python FastAPI Developer",
      "Rajshahi",
    ],
    authors: [{ name: profile.name, url: siteUrl }],
    creator: profile.name,
    publisher: profile.name,
    applicationName: `${profile.name} — Portfolio`,
    category: "technology",
    alternates: { canonical: "/", languages: { en: "/" } },
    icons: {
      icon: [{ url: "/icon.svg?v=ak2", type: "image/svg+xml" }],
      apple: [{ url: "/icon.svg?v=ak2", type: "image/svg+xml" }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: siteUrl,
      siteName: `${profile.name} — Portfolio`,
      locale: "en_BD",
      type: "profile",
      firstName: "Anjan Kumar",
      lastName: "Das",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    ...(googleVerification ? { verification: { google: googleVerification } } : {}),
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
  const { profile, settings } = await getContent();
  const siteUrl = resolveSiteUrl(settings);
  const personId = `${siteUrl}/#person`;
  const [locality, country] = profile.location.split(",").map((part) => part.trim());
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${profile.name} — Portfolio`,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: `${profile.name} | ${profile.headline}`,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": personId },
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: ["Anjan Das", "Anjan"],
        url: siteUrl,
        image: profile.photo.startsWith("http") ? profile.photo : `${siteUrl}${profile.photo}`,
        jobTitle: profile.role,
        description: profile.tagline,
        email: `mailto:${profile.email}`,
        // City/country only — never a street address.
        address: {
          "@type": "PostalAddress",
          addressLocality: locality,
          addressCountry: country === "Bangladesh" ? "BD" : country,
        },
        alumniOf: { "@type": "EducationalOrganization", name: profile.education.institution },
        worksFor: { "@type": "Organization", name: "Fixensy" },
        sameAs: [profile.linkedin, profile.github].filter(Boolean),
        knowsAbout: [
          "Software Engineering",
          "Backend Development",
          "Cloud Computing",
          "AWS",
          "Python",
          "FastAPI",
          "React",
          "PostgreSQL",
          "AI-Powered Software Systems",
          "Full-Stack Development",
        ],
      },
    ],
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
