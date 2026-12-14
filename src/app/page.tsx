import DreamframeHero from "@/components/DreamframeHero";
import LogoCarouselSection from "@/components/LogoCarouselSection";
import BentoShowcaseSection from "@/components/BentoShowcaseSection";
import ModelCreatorSection from "@/components/ModelCreatorSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <DreamframeHero />
      <LogoCarouselSection />
      <BentoShowcaseSection />
      <ModelCreatorSection />
      <FooterSection />
    </main>
  );
}
