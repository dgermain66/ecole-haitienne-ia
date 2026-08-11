import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "École Haïtienne IA — Apprendre. Comprendre. Réussir.",
  description: "Plateforme pédagogique haïtienne assistée par IA. Du 1re AF à la NS4/Philosophie. Cours, professeurs IA, examens blancs, dissertation philosophique.",
  keywords: ["école", "Haïti", "IA", "éducation", "MENFP", "philosophie", "mathématiques", "français", "kreyòl"],
  authors: [{ name: "École Haïtienne IA" }],
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  manifest: "/manifest.json",
  themeColor: "#059669",
  appleWebApp: {
    capable: true,
    title: "École IA Haiti",
    statusBarStyle: "default",
  },
  openGraph: {
    title: "École Haïtienne IA",
    description: "Une école numérique haïtienne, assistée par intelligence artificielle.",
    type: "website",
    locale: "fr_HT",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
