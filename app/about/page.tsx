import type { Metadata } from "next";
import Link from "next/link";
import { EstimateSection } from "@/components/Estimate";
import { About, Steps } from "@/components/Sections";
import { Arrow, btn } from "@/components/ui";
import { img, towns } from "@/lib/data";

export const metadata: Metadata = { title: "About Greg Jones", description: "Greg Jones and his crew remodel homes in Maryville, Knoxville and nearby, with over 22 years of experience." };

export default function Page() {
  return (
    <>
      <About page />
      <Steps />
      <section className="on-dark section-y bg-char text-white">
        <div className="wrap grid items-center gap-9 md:grid-cols-2 md:gap-[clamp(32px,6vw,88px)]">
          <img data-rv src={img("framing-crew.webp")} loading="lazy" alt="A crew member nailing the bottom plate of a new wall" className="aspect-[4/5] w-full rounded-xl object-cover md:max-h-[640px]" />
          <div data-rv>
            <h2>From the first stud to the last coat</h2>
            <p className="mt-5 text-[1.12rem] text-[#d3dcea]">Kitchens, bathrooms and decks make up much of the work. Additions, porches, floors and paint fill in the rest.</p>
            <p className="mt-4 text-[1.12rem] text-[#d3dcea]">You’ll find the crew in {towns.slice(0, -1).join(", ")} and {towns.at(-1)}.</p>
            <p className="mt-8 flex flex-wrap gap-3"><Link href="/services/" className={btn("brand")}>See all services<Arrow /></Link><Link href="/work/" className={btn("light")}>See our work</Link></p>
          </div>
        </div>
      </section>
      <EstimateSection />
    </>
  );
}
