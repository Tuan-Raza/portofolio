import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  title:
    "Raza Ikhsan Al Fitrah — Full-Stack Digital Entrepreneur | Web & AI Solutions Specialist",
  description:
    "Portfolio of Raza Ikhsan Al Fitrah — Informatics Engineering student at STTI Sony Sugema, Founder & CEO of Azaadesigns ID, Google Student Ambassador 2026 Finalist, Lead Trainer Gemini Academy, and Microsoft Elevate Certified AI Builder.",
  keywords: [
    "Raza Ikhsan Al Fitrah",
    "Azaadesigns ID",
    "Full-Stack Digital Entrepreneur",
    "Web Developer Indonesia",
    "AI Automation n8n Gemini",
    "STTI Sony Sugema",
    "Google Student Ambassador 2026",
    "Gemini Academy",
  ],
  authors: [{ name: "Raza Ikhsan Al Fitrah", url: "https://azaadesignsid.site" }],
  openGraph: {
    title:
      "Raza Ikhsan Al Fitrah — Full-Stack Digital Entrepreneur & AI Solutions Specialist",
    description:
      "Building lean web systems, AI automation pipelines, and high-impact digital ecosystems. Founder of Azaadesigns ID.",
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    siteName: "Raza Ikhsan Al Fitrah Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raza Ikhsan Al Fitrah — Web & AI Solutions Specialist",
    description:
      "Full-Stack Digital Entrepreneur, Founder of Azaadesigns ID, and Gemini Academy Lead Trainer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('raza-portfolio-theme');
                  if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                  var lang = localStorage.getItem('raza-portfolio-lang');
                  if (lang === 'en' || lang === 'id') {
                    document.documentElement.lang = lang;
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#060B18] dark:text-[#F8FAFC]">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
