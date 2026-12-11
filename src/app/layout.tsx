import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { PROFILE } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { ResumeModalProvider } from "@/components/ui/ResumeModalProvider";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_DESCRIPTION =
  "Priyam Jaiswal is a Software Developer specializing in Full Stack and Backend engineering with Java, Spring Boot, Apache Kafka, Node.js, React, and AI-integrated microservices.";

export const metadata: Metadata = {
  title: "Priyam Jaiswal | Software Developer",
  description: SITE_DESCRIPTION,
  keywords: [
    "Priyam Jaiswal",
    "Software Developer",
    "Full Stack Developer",
    "Backend Developer",
    "Java Full Stack Developer",
    "Java Developer",
    "Spring Boot",
    "Apache Kafka",
    "Microservices",
    "React",
    "Next.js",
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Priyam Jaiswal | Software Developer",
    description: SITE_DESCRIPTION,
    siteName: "Priyam Jaiswal | Software Developer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Priyam Jaiswal | Software Developer",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#15110e" },
    { media: "(prefers-color-scheme: light)", color: "#f5efe6" },
  ],
};

/**
 * Inline pre-hydration script to apply persisted theme before first paint (prevents flash).
 */
const THEME_INIT_SCRIPT = `
(function () {
  try {
    var saved = localStorage.getItem('priyam-portfolio-theme');
    if (saved === 'dark' || saved === 'dim' || saved === 'light') {
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.primaryRole,
    description: SITE_DESCRIPTION,
    email: `mailto:${PROFILE.email}`,
    sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.leetcode],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Veer Bahadur Singh Purvanchal University",
    },
    knowsAbout: [
      "Software Development",
      "Java",
      "Spring Boot",
      "Microservices",
      "Apache Kafka",
      "Node.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "Docker",
      "Generative AI",
    ],
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${playfairDisplay.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[var(--accent-cyan)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#07080d]"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <SmoothScrollProvider>
            <ResumeModalProvider>{children}</ResumeModalProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
