import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/builder-hub/HeroSection";
import { BuilderShowcase } from "@/components/builder-hub/BuilderShowcase";
import { GuidanceCallSection } from "@/components/builder-hub/GuidanceCallSection";

export const metadata = {
  title: "Builder Hub | Ayan Deployed",
  description: "Share your startup, find collaborators, and connect with builders.",
};

export const dynamic = 'force-dynamic';

export default function BuilderHubPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24">
        <HeroSection />
        <BuilderShowcase />
        <GuidanceCallSection />
      </main>
    </>
  );
}
