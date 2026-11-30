import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Providers from "@/components/Providers";
import { education, integrations, profile, stack } from "@/data/portfolio";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const title = `${profile.name} — ${profile.role}`;
const description =
  "Software Engineer working across the full stack and AI, with nearly 2 years of experience building and scaling SaaS platforms, CRM systems and AI-powered tools with React, Next.js, Node.js and PostgreSQL.";

const siteUrl = "https://dharmikpuri.github.io";

// Structured data for search engines: a profile page about one person. Every value comes from the page content.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description,
    url: siteUrl,
    image: `${siteUrl}${profile.photo}`,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressCountry: "IN" },
    alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.place })),
    knowsAbout: [...new Set([...stack.flatMap((l) => l.items), ...integrations].map((s) => s.name))],
    sameAs: [profile.github, profile.linkedin],
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "AI",
    "RAG",
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "SaaS",
    "CRM",
    "WhatsApp API",
    profile.name,
  ],
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${profile.name} — ${profile.role}` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "32x32" }],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f4f0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The intro script marks returning visitors on <html> before React hydrates.
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`} suppressHydrationWarning>
      <body>
        {/* A plain inline script, not next/script: it must run while the HTML is parsed, before the intro paints.
            next/script's beforeInteractive queues inline code until the runtime loads, which is too late here. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("intro-seen")){document.documentElement.setAttribute("data-intro-seen","")}else{localStorage.setItem("intro-seen","1")}}catch(e){}`,
          }}
        />
        {/* First visit only: a one-line hello, then the curtain lifts. Pure CSS, never blocks clicks. */}
        <div aria-hidden className="intro">
          <p className="intro-line">
            <span className="text-ember">&gt;</span> <span className="intro-type">hello, I&apos;m Dharmik</span>
          </p>
        </div>
        <script
          type="application/ld+json"
          // Escaping "<" keeps the JSON from ever closing the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
