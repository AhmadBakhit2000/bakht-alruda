import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FacultiesPreview from "@/components/FacultiesPreview";
import { QuickAccessHub, StatsSection, NewsSection } from "@/components/Sections";
import type { Locale } from "@/data/universityData";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  return (
    <>
      <Navbar locale={locale} />
      <main>
        <HeroSection locale={locale} />
        <QuickAccessHub locale={locale} />
        <StatsSection locale={locale} />
        <FacultiesPreview locale={locale} />
        <NewsSection locale={locale} />
      </main>
    </>
  );
}
