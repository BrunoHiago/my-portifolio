import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://brunoxavier.dev.br";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bruno Hiago Xavier | Desenvolvedor Full Stack",
    template: "%s | Bruno Hiago Xavier",
  },
  description: "Desenvolvedor full stack em fintech. Criador do InvestTrack, controle de investimentos em Go e Next.js com rendimento calculado a partir das séries do Banco Central.",
  keywords: ["Bruno Hiago Xavier", "Desenvolvedor Full Stack", "Go", "Golang", "Next.js", "NestJS", "Kotlin", "Fintech", "InvestTrack"],
  authors: [{ name: "Bruno Hiago Xavier", url: siteUrl }],
  creator: "Bruno Hiago Xavier",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Bruno Hiago Xavier",
    title: "Bruno Hiago Xavier | Desenvolvedor Full Stack",
    description: "Full stack em fintech. Criador do InvestTrack (Go + Next.js).",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bruno Hiago Xavier | Desenvolvedor Full Stack",
    description: "Full stack em fintech. Criador do InvestTrack (Go + Next.js).",
  },
  robots: { index: true, follow: true },
};

// Runs before first paint so a dark-mode visitor never sees a light flash.
const themeScript = `try{var t=localStorage.getItem("theme");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="h-full scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${mono.variable} min-h-full font-sans`}>
        {children}
      </body>
    </html>
  );
}
