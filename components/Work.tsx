"use client";
import { useState } from "react";
import { services, stages } from "@/lib/data";
import photos from "@/lib/photos.json";
import { PhotoGrid, type Photo } from "./PhotoGrid";
import { StageCard } from "./Stages";
import { btn } from "./ui";

const byService = photos as Record<string, Photo[]>;
const every = [...new Map(Object.values(byService).flat().map((p) => [p.src, p])).values()];
// Mix the rooms so the first screen is not all kitchens
const mixed = every.map((p, i) => [((i * 37) % every.length), p] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

/** One filter drives both the during/after pairs and the photos. */
export function Work() {
  const [pick, setPick] = useState("");
  const [morePhotos, setMorePhotos] = useState(false);
  const jobs = stages.filter((s) => !pick || s.service === pick);
  const shots = pick ? byService[pick] : mixed;
  const shotsShown = pick || morePhotos ? shots : shots.slice(0, 24);
  const chip = (id: string, label: string) => (
    <button key={id} type="button" aria-pressed={pick === id} onClick={() => setPick(id)}
      className={`min-h-11 shrink-0 rounded-lg px-4 font-semibold transition-colors ${pick === id ? "bg-brand font-bold text-white" : "bg-pale hover:bg-line"}`}>{label}</button>
  );
  return (
    <div className="wrap pb-[clamp(60px,7.5vw,108px)] pt-10 md:pt-14">
      <div role="group" aria-label="Filter by service" className="no-bar flex gap-2 max-md:-mx-[18px] max-md:overflow-x-auto max-md:px-[18px] max-md:py-1 md:flex-wrap">
        {chip("", "All work")}{services.map((s) => chip(s.id, s.name))}
      </div>
      {jobs.length > 0 && <>
        <h2 className="mb-6 mt-12 md:mb-8">During and after</h2>
        <div className="grid gap-x-5 gap-y-9 md:grid-cols-2">{jobs.map((s) => <StageCard key={s.id} stage={s} />)}</div>
      </>}
      <h2 className="mb-6 mt-16 md:mb-8 md:mt-20">Job photos</h2>
      <PhotoGrid key={pick} photos={shotsShown} />
      {shotsShown.length < shots.length && <p className="mt-6 text-center"><button type="button" onClick={() => setMorePhotos(true)} className={btn("line")}>Show all {shots.length} photos</button></p>}
    </div>
  );
}
