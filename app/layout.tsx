import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { LocaleProvider } from "@/shared/i18n";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider, themeInitScript } from "@/shared/theme";
import { SITE } from "@/shared/constants";
import "./globals.css";

// Fira Code, self-hosted (variable weight 300–700). Same typeface as before,
// served from the app instead of Google Fonts.
const firaCode = localFont({
  variable: "--font-fira-code",
  display: "swap",
  weight: "300 700",
  src: "../node_modules/@fontsource-variable/fira-code/files/fira-code-latin-wght-normal.woff2",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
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
    <html lang="en" className={firaCode.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <LocaleProvider>
          <ThemeProvider>{children}</ThemeProvider>
          {/* Privacy-friendly visit metrics (no cookies) and Core Web Vitals */}
          <Analytics />
          <SpeedInsights />
        </LocaleProvider>
      </body>
    </html>
  );
}
