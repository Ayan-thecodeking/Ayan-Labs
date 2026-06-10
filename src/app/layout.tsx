import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayan, Deployed — Founder Operating System",
  description:
    "A live founder OS tracking projects, revenue, failures, and learnings from building startups in public.",
  keywords: ["startup", "build in public", "indie hacker", "saas", "founder"],
  openGraph: {
    title: "Ayan, Deployed",
    description: "Building products in public. Some will fail. All will teach something.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} dark`}>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-inter bg-bg text-white antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
