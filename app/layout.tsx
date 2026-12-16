import type { Metadata } from "next";
import { Fira_Code } from "next/font/google";
import { LocaleProvider } from "@/shared/i18n";
import { ThemeProvider } from "@/shared/theme";
import "./globals.css";

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Alberto Hermosillo | Senior Frontend Engineer",
    template: "%s | Alberto Hermosillo",
  },
  description:
    "Senior Frontend Engineer with 5+ years shipping production web and mobile products with React, Next.js, TypeScript, and React Native. Full-stack experience with Node.js, Laravel, PostgreSQL, and Firebase, plus AI-assisted development.",
  keywords: [
    "frontend engineer",
    "software engineer",
    "react",
    "next.js",
    "typescript",
    "react native",
    "node.js",
    "full-stack",
    "ai-assisted development",
    "portfolio",
  ],
  authors: [{ name: "Alberto Hermosillo" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_MX"],
    siteName: "Alberto Hermosillo",
    title: "Alberto Hermosillo | Senior Frontend Engineer",
    description:
      "Frontend Engineer building production web and mobile products with React, Next.js, TypeScript, and React Native — full-stack and AI-assisted.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alberto Hermosillo | Senior Frontend Engineer",
    description:
      "Frontend Engineer building production web and mobile products with React, Next.js, TypeScript, and React Native — full-stack and AI-assisted.",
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
    <html lang="es" className={firaCode.variable} suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased">
        <LocaleProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
