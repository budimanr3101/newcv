import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/layout/ScrollProgress";
import ParticleBackground from "@/components/ui/ParticleBackground";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

const siteUrl = "https://budiman-rahardjo.vercel.app";

export const metadata: Metadata = {
  title: "Budiman Rahardjo | Cloud Engineer",
  description:
    "Portfolio of Budiman Rahardjo — AWS Cloud Engineer with 5+ years of experience in cloud migration, Kubernetes orchestration, and CI/CD automation. AWS Certified Solutions Architect – Professional.",
  openGraph: {
    title: "Budiman Rahardjo | Cloud Engineer",
    description:
      "AWS Cloud Engineer with 5+ years of experience designing scalable cloud infrastructure. AWS Certified Solutions Architect – Professional.",
    url: siteUrl,
    siteName: "Budiman Rahardjo Portfolio",
    images: [
      {
        url: `${siteUrl}/images/og-preview.svg`,
        width: 1200,
        height: 630,
        alt: "Budiman Rahardjo — AWS Cloud Engineer",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  metadataBase: new URL(siteUrl),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark h-full antialiased ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <ScrollProgress />
        <Navbar />
        <ParticleBackground />
        <div className="flex-1">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
