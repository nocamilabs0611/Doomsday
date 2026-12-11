import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import FrameHero from "@/components/FrameHero";
import OriginSection from "@/components/OriginSection";
import CharactersSection from "@/components/CharactersSection";
import PowersSection from "@/components/PowersSection";
import GallerySection from "@/components/GallerySection";
import VillainsSection from "@/components/VillainsSection";
import CTASection from "@/components/CTASection";
import TrailersSection from "@/components/TrailersSection";
import QuoteSection from "@/components/QuoteSection";

export default function HomePage() {
  return (
    <main className="relative bg-[#030604] text-[#f0f2f0]">
      <Loader />
      <Navbar />
      <FrameHero />

      <div className="section-divider" />
      <OriginSection />

      <div className="section-divider" />
      <CharactersSection />

      <div className="section-divider" />
      <PowersSection />

      <div className="section-divider" />
      <GallerySection />

      <div className="section-divider" />
      <VillainsSection />

      <div className="section-divider" />
      <CTASection />

      <div className="section-divider" />
      <TrailersSection />

      <div className="section-divider" />
      <QuoteSection />
    </main>
  );
}
