import { Hero } from "@/components/Hero";
import { About, Trust } from "@/components/Sections";
import { StageGallery } from "@/components/Stages";
import { Blog } from "@/components/Blog";
import { EstimateSection, QuickEstimate } from "@/components/Estimate";
import { Gallery } from "@/components/Gallery";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickEstimate />
      <Trust />
      <Services />
      <StageGallery />
      <About />
      <Reviews />
      <Gallery />
      <Blog />
      <EstimateSection />
    </>
  );
}
