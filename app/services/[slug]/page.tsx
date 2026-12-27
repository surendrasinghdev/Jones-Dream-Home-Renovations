import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { EstimateSection, Prefill } from "@/components/Estimate";
import { serviceIcons } from "@/components/icons";
import { PhotoGrid, type Photo } from "@/components/PhotoGrid";
import { ServiceCard } from "@/components/ServiceCard";
import { StageCard } from "@/components/Stages";
import { Arrow, Head, btn } from "@/components/ui";
import { PHONE, TEL, exterior, findService, findStage, img, interior, services } from "@/lib/data";
import photos from "@/lib/photos.json";
import reviews from "@/lib/reviews.json";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ id }) => ({ slug: id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = findService((await params).slug);
  return { title: `${s.title} in Maryville, TN`, description: `${s.text} Call Greg Jones at ${PHONE}.` };
}

export default async function Page({ params }: Props) {
  const s = findService((await params).slug);
  const jobs = s.stages.map(findStage);
  const review = reviews.find((r) => r.name === s.review)!;
  const shots = (photos as Record<string, Photo[]>)[s.id];
  const main = shots.find((p) => p.src === s.photo);
  const inside = interior.includes(s);
  const group = inside ? interior : exterior;
  const at = group.indexOf(s);
  const others = [1, 2, 3, 4].map((n) => group[(at + n) % group.length]);
  const Icon = serviceIcons[s.id];
  return (
    <>
      <Prefill service={s.name} />
      <section className="wrap grid items-center gap-8 py-8 md:grid-cols-[1fr_1.1fr] md:gap-[clamp(28px,5vw,72px)] md:py-12">
        <div>
          <p className="mb-5 flex items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand text-white"><Icon aria-hidden className="size-7" strokeWidth={1.8} /></span>
            <span className="leading-tight"><Link href="/services/" className="block font-bold underline decoration-brand decoration-2 underline-offset-4">All services</Link><span className="text-base text-mid">{inside ? "Inside" : "Outside and structure"}</span></span>
          </p>
          <h1 className="text-[clamp(2.4rem,4.2vw,3.6rem)]">{s.title}</h1>
          <p className="mt-5 max-w-[33em] text-[1.14rem] text-mid">{s.text}</p>
          <p className="mt-7 flex flex-wrap gap-3"><a href="#estimate" className={btn("brand", "max-md:flex-1")}>Request an estimate<Arrow /></a><a href={TEL} className={btn("line", "max-md:flex-1")}>{PHONE}</a></p>
        </div>
        <img src={img(`${s.photo}.webp`)} alt={main?.caption ?? s.name} fetchPriority="high" className="aspect-[5/4] w-full rounded-xl object-cover md:max-h-[560px]" />
      </section>

      <section className="on-dark section-y bg-char text-white">
        <div className="wrap grid gap-10 md:grid-cols-2 md:gap-[clamp(32px,6vw,96px)]">
          <div data-rv>
            <h2>What it can cover</h2>
            <p className="mt-4 text-[#d3dcea]">{s.more}</p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {s.list.map((x) => <li key={x} className="flex items-start gap-3 text-[1.1rem] font-medium"><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white"><Check aria-hidden className="size-4" strokeWidth={3} /></span>{x}</li>)}
            </ul>
          </div>
          <figure data-rv className="self-center rounded-xl bg-white p-7 text-ink md:p-9">
            <blockquote className="text-[1.12rem]/[1.65]">“{review.text}”</blockquote>
            <figcaption className="mt-5 font-semibold">{review.name}<span className="block text-base font-normal text-mid">Google review</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap section-y">
        {jobs.length > 0 && <>
          <h2 className="mb-7 md:mb-9">During and after</h2>
          <div className={`mb-16 grid gap-x-5 gap-y-9 md:mb-20 ${jobs.length === 1 ? "max-w-[860px]" : "md:grid-cols-2"} ${jobs.length === 3 ? "xl:grid-cols-3" : ""}`}>{jobs.map((j) => <StageCard key={j.id} stage={j} />)}</div>
        </>}
        <h2 className="mb-7 md:mb-9">Job photos</h2>
        <PhotoGrid photos={shots} />
      </section>

      <section className="section-y bg-pale">
        <div className="wrap">
          <Head title={inside ? "More inside the house" : "More outside and structural work"}><Link href="/services/" className={btn("line")}>All services<Arrow /></Link></Head>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 xl:grid-cols-4">{others.map((x) => <ServiceCard key={x.id} service={x} />)}</div>
        </div>
      </section>
      <EstimateSection />
    </>
  );
}
