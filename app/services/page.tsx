import type { Metadata } from "next";
import { EstimateSection } from "@/components/Estimate";
import { PageHead } from "@/components/PageHead";
import { ServiceCard } from "@/components/ServiceCard";
import { exterior, interior } from "@/lib/data";

export const metadata: Metadata = { title: "Services", description: "Kitchens, bathrooms, full remodels, flooring, tile, decks, porches, additions and painting in Maryville and Knoxville, TN." };

export default function Page() {
  return (
    <>
      <PageHead title="Twelve ways to change a house">Start with one room or the whole floor plan. Each service has its own page with photos from real jobs.</PageHead>
      <div className="wrap section-y !pt-12 md:!pt-16">
        {([["Inside", interior], ["Outside and structure", exterior]] as const).map(([t, items]) => (
          <section key={t} className="mb-16 last:mb-0 md:mb-20">
            <h2 className="mb-7 md:mb-9">{t}</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-11 md:grid-cols-3">{items.map((s) => <ServiceCard key={s.id} service={s} />)}</div>
          </section>
        ))}
      </div>
      <EstimateSection />
    </>
  );
}
