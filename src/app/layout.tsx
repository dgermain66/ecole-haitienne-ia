import type { Metadata, Viewport } from "next";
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
  manifest: "/manifest.json",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "École Haïtienne IA",
  },
  openGraph: {
    title: "École Haïtienne IA",
    description: "Une école numérique haïtienne, assistée par intelligence artificielle.",
    type: "website",
    locale: "fr_HT",
  },
  applicationName: "École Haïtienne IA",
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#059669",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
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
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js').catch(() => {});
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
