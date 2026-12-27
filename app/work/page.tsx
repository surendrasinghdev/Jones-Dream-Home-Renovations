import type { Metadata } from "next";
import { EstimateSection } from "@/components/Estimate";
import { PageHead } from "@/components/PageHead";
import { Work } from "@/components/Work";

export const metadata: Metadata = { title: "Our work", description: "Photos of kitchens, bathrooms, decks and porches by Jones Dream Home Renovations around Maryville, TN." };

export default function Page() {
  return (
    <>
      <PageHead title="Kitchens, porches and the mess in between">Photos from the company’s own Google listing, finished rooms and jobs in progress alike. Pick a service to narrow them down.</PageHead>
      <Work />
      <EstimateSection />
    </>
  );
}
