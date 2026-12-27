import type { Metadata } from "next";
import { EstimateSection } from "@/components/Estimate";
import { PageHead } from "@/components/PageHead";
import { Arrow, btn } from "@/components/ui";
import { MAPS_URL, RATING, REVIEW_COUNT } from "@/lib/data";
import reviews from "@/lib/reviews.json";

export const metadata: Metadata = { title: "Reviews", description: "Google reviews of Jones Dream Home Renovations from customers around Maryville and Knoxville, TN." };

export default function Page() {
  return (
    <>
      <PageHead title="What customers say about Greg">{`A selection of ${reviews.length} from ${REVIEW_COUNT} Google reviews, word for word. The average across all of them is ${RATING} out of 5.`}</PageHead>
      <section aria-label="Reviews" className="wrap section-y !pt-12 md:!pt-16">
        <div className="gap-5 md:columns-2 xl:columns-3">
          {reviews.map((r) => (
            <figure key={r.name} className="mb-5 break-inside-avoid rounded-xl bg-pale p-7">
              <blockquote>“{r.text}”</blockquote>
              <figcaption className="mt-4 font-semibold">{r.name}<span className="block text-base font-normal text-mid">Google review</span></figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 flex flex-wrap gap-3">
          <a className={btn("line")} target="_blank" rel="noopener" href={MAPS_URL}>Read all {REVIEW_COUNT} on Google<Arrow /></a>
        </p>
      </section>
      <EstimateSection />
    </>
  );
}
