"use client";
import Link from "next/link";
import { useState } from "react";
import { MAPS_URL, RATING, REVIEW_COUNT, img } from "@/lib/data";
import { serviceIcons } from "./icons";
import { Arrow, Stars, btn } from "./ui";

const rooms = [
  { id: "kitchens", name: "Kitchens", photo: "kitchen-star-tile", alt: "White kitchen with star-pattern tile, butcher block counters and a farmhouse sink", at: "object-center" },
  { id: "bathrooms", name: "Bathrooms", photo: "shower-glass", alt: "Glass corner shower with marble-look tile and a hexagon floor", at: "object-[60%_50%]" },
  { id: "decks", name: "Decks", photo: "deck-pool", alt: "Composite deck with black railing beside a pool, with new boards going down", at: "object-[40%_30%]" },
  { id: "full-remodels", name: "Full remodels", photo: "house-exterior", alt: "Small house with fresh green siding, wood shutters and an orange door", at: "object-[30%_50%]" },
];

export function Hero() {
  const [open, setOpen] = useState(0);
  return (
    <section className="on-dark bg-char text-white">
      <div className="wrap grid items-center gap-9 pb-10 pt-9 md:pb-14 md:pt-12 xl:grid-cols-[1fr_1.18fr] xl:gap-14 xl:pb-[116px] xl:pt-14">
        <div>
          <a href={MAPS_URL} target="_blank" rel="noopener" className="mb-6 inline-flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 font-semibold decoration-sky decoration-2 underline-offset-4 hover:underline"><Stars />{RATING} on Google from {REVIEW_COUNT} reviews</a>
          <h1 className="text-[clamp(2.5rem,4.7vw,4.15rem)] leading-[1.02]">Remodeling for Maryville homes, kitchen to back deck.</h1>
          <p className="mt-5 max-w-[33em] text-[1.16rem] text-[#d3dcea]">Greg Jones brings more than 22 years of experience to kitchens, bathrooms, decks and full remodels in Maryville, Knoxville and the towns around them.</p>
          <p className="mt-7 flex flex-wrap gap-3">
            <a href="#estimate" className={btn("brand", "max-md:flex-1")}>Request an estimate<Arrow /></a>
            <Link href="/work/" className={btn("light", "max-md:flex-1")}>See our work</Link>
          </p>
        </div>
        <div className="rooms" role="group" aria-label="Recent work by room">
          {rooms.map((r, k) => {
            const on = k === open, Icon = serviceIcons[r.id];
            return (
              <div key={r.id} data-open={on} onMouseEnter={() => setOpen(k)} className="relative overflow-hidden rounded-xl bg-ink">
                <img src={img(`${r.photo}.webp`)} alt={r.alt} fetchPriority={k ? undefined : "high"} className={`absolute inset-0 size-full object-cover ${r.at}`} />
                <span aria-hidden className={`absolute inset-0 bg-linear-to-t from-[#08142a]/90 via-transparent to-transparent transition-colors duration-500 ${on ? "" : "bg-[#0e1f38]/45"}`} />
                <button type="button" aria-pressed={on} aria-label={`Show ${r.name.toLowerCase()}`} onClick={() => setOpen(k)} className="absolute inset-0 -outline-offset-4" />
                {on ? (
                  <Link href={`/services/${r.id}/`} className="group absolute bottom-3 left-3 flex min-h-12 animate-fade items-center gap-2.5 whitespace-nowrap px-1 font-disp text-[1.5rem] font-bold md:bottom-5 md:left-5 md:text-[1.8rem]">{r.name}<Arrow /></Link>
                ) : (
                  <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center gap-3 md:bottom-5"><span className="rotate-180 whitespace-nowrap font-disp text-lg font-semibold [writing-mode:vertical-rl]">{r.name}</span><Icon className="size-6" /></span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
