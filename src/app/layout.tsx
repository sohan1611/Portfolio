import type { Metadata, Viewport } from "next";
import { Lato, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CommandPalette } from "@/components/CommandPalette";
import { Sidebar } from "@/components/Sidebar";
import { WelcomeIntro } from "@/components/WelcomeIntro";
import { homeLink, portfolioData, siteCopy } from "@/data/portfolio";

const lato = Lato({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: 'swap',
});

const siteUrl = portfolioData.personal.siteUrl;

export const metadata: Metadata = {
  title: siteCopy.homeMetadataTitle,
  description: homeLink.description,
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteCopy.portfolioMetadataTitle,
    description: homeLink.description,
    url: siteUrl,
    siteName: portfolioData.personal.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteCopy.portfolioMetadataTitle,
    description: homeLink.description,
  },
  robots: {
    index: true,
    follow: true,
  }
};

export const viewport: Viewport = {
  themeColor: "#121518",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        "name": portfolioData.personal.name,
        "jobTitle": "Software Engineering Intern Candidate",
        "url": siteUrl,
        "sameAs": [
          portfolioData.personal.linkedin,
          portfolioData.personal.github
        ],
        "alumniOf": {
          "@type": "CollegeOrUniversity",
          "name": portfolioData.education[0].institution
        },
        "knowsAbout": Object.values(portfolioData.skillGroups).flat()
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        "url": siteUrl,
        "name": "Sohan Mandal Portfolio",
        "publisher": {
          "@id": `${siteUrl}/#person`
        }
      }
    ]
  };

  return (
    <html lang="en" className={`${lato.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <script
          dangerouslySetInnerHTML={{ __html: `(() => {
            try {
              const root = document.documentElement;
              root.classList.add("js");
              if (location.pathname !== "/" || location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
              // Once per calendar day in the visitor's own timezone: the flag holds the local date
              // (YYYY-MM-DD) the intro last finished on, and WelcomeIntro writes back this same day.
              const now = new Date();
              const today = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
              try { if (localStorage.getItem("sohan16:intro-seen") === today) return; } catch {}
              root.dataset.introDay = today;
              root.dataset.introStarted = String(performance.now());
              root.dataset.intro = "play";
              setTimeout(() => {
                if (document.querySelector(".intro-cover")) return;
                delete root.dataset.intro;
                delete root.dataset.introStarted;
                delete root.dataset.introDay;
              }, 2500);
            } catch {}
          })()` }}
        />
      </head>
      <body
        className="font-sans min-h-screen bg-background text-foreground dark"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-card focus:px-4 focus:py-2 focus:text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
        >
          {siteCopy.skipLink}
        </a>
        <WelcomeIntro />
        <Sidebar />
        <CommandPalette />
        <main id="main-content" tabIndex={-1} className="min-w-0 scroll-mt-14 lg:ml-[246px] lg:scroll-mt-0">
          {children}
        </main>
      </body>
    </html>
  );
}
