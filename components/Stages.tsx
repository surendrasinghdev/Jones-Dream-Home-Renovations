"use client";
import { useRef, useState } from "react";
import { img, stages, type Stage } from "@/lib/data";

/** Two photos of one job. The angles differ, so they sit side by side instead of under a slider. */
export function StageView({ stage: s, eager, className = "aspect-[1/.82]" }: { stage: Stage; eager?: boolean; className?: string }) {
  const tag = "absolute left-3 top-3 rounded-md px-3 py-1 text-[15px] font-semibold";
  const pic = "absolute inset-0 size-full animate-fade object-cover";
  const loading = eager ? undefined : "lazy";
  return (
    <div className={`grid grid-cols-[1fr_1.35fr] gap-1.5 overflow-hidden rounded-xl ${className}`}>
      <div className="relative overflow-hidden bg-pale"><img src={img(`${s.from}.webp`)} alt={`During the work: ${s.fromAlt}`} loading={loading} className={pic} /><span className={`${tag} bg-ink/90 text-white`}>During</span></div>
      <div className="relative overflow-hidden bg-pale"><img src={img(`${s.to}.webp`)} alt={`Later: ${s.toAlt}`} loading={loading} className={pic} /><span className={`${tag} bg-brand text-white`}>After</span></div>
    </div>
  );
}

export function StageCard({ stage: s }: { stage: Stage }) {
  return (
    <figure>
      <StageView stage={s} />
      <figcaption className="mt-3.5"><b className="block font-disp text-[1.3rem]/tight font-semibold">{s.name}</b><span className="text-mid">{s.text}</span></figcaption>
    </figure>
  );
}

export function StageGallery() {
  const [i, setI] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const pick = (n: number) => {
    setI(n);
    const r = box.current!.getBoundingClientRect();
    if (r.top < 100 || r.bottom > innerHeight + 40) scrollTo({ top: scrollY + r.top - 130 });
  };
  return (
    <section id="work" className="wrap section-y grid items-center gap-7 md:grid-cols-[1.3fr_1fr] md:gap-[clamp(26px,4vw,64px)]">
      <div ref={box} data-rv className="max-md:order-2"><StageView key={stages[i].id} stage={stages[i]} className="aspect-square md:aspect-[1/.95]" /></div>
      <div className="max-md:contents" data-rv>
        <div><h2>Halfway there, then done</h2>
          <p className="mt-4 text-[1.14rem] text-mid">Pick a job to see the same room or porch during the work and after it.</p></div>
        <div role="group" aria-label="Projects" className="border-t border-line max-md:order-3 md:mt-6">
          {stages.map((s, k) => (
            <button key={s.id} type="button" aria-pressed={k === i} onClick={() => pick(k)} className="group grid w-full grid-cols-[62px_1fr] items-center gap-4 border-b border-line py-2.5 text-left">
              <img src={img(`${s.to}.webp`)} alt="" loading="lazy" className={`h-[54px] w-[62px] rounded object-cover outline-3 transition-[outline-color] ${k === i ? "outline-brand" : "outline-transparent"}`} />
              <span><b className="block font-disp text-[1.18rem]/tight font-semibold decoration-brand decoration-2 underline-offset-4 group-hover:underline">{s.name}</b><span className="block text-base/snug text-mid">{s.text}</span></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
