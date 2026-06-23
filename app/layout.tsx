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
    default: "Alberto Hermosillo | Frontend Software Engineer",
    template: "%s | Alberto Hermosillo",
  },
  description:
    "Frontend Software Engineer with 4+ years building scalable web and mobile apps with React and React Native. Portfolio and professional journey.",
  keywords: [
    "frontend engineer",
    "react",
    "react native",
    "next.js",
    "typescript",
    "portfolio",
    "mobile development",
  ],
  authors: [{ name: "Alberto Hermosillo" }],
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "Alberto Hermosillo",
    title: "Alberto Hermosillo | Frontend Software Engineer",
    description:
      "Frontend Software Engineer specializing in React and React Native. Building scalable web and mobile applications.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alberto Hermosillo | Frontend Software Engineer",
    description:
      "Frontend Software Engineer specializing in React and React Native.",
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
