import type { Metadata } from "next";
import { PostCard } from "@/components/Blog";
import { EstimateSection } from "@/components/Estimate";
import { PageHead } from "@/components/PageHead";
import { posts } from "@/lib/data";

export const metadata: Metadata = { title: "Blog", description: "Short reads on planning a kitchen, a tiled shower, a deck or a screened porch." };

export default function Page() {
  return (
    <>
      <PageHead title="Before you start a project">Sample articles written for this design concept. Greg’s own advice would replace them on the live site.</PageHead>
      <section aria-label="Articles" className="bg-white">
        <div className="wrap section-y !pt-12 md:!pt-16 [&_a]:!bg-pale">
          <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">{posts.map((p, k) => <PostCard key={p.slug} post={p} big={!k} side={!!k} />)}</div>
        </div>
      </section>
      <EstimateSection />
    </>
  );
}
