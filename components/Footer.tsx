import Link from "next/link";
import { ArrowUpRight, Clock, FileText, MapPin, Phone, Star } from "lucide-react";
import { HOURS, MAPS_URL, MAP_EMBED, NAME, PHONE, RATING, REVIEW_COUNT, TEL, nav, towns } from "@/lib/data";
import { Logo } from "./Logo";

const explore = nav.slice(0, 5);

export function Footer() {
  const link = "flex w-fit items-center gap-3 py-1.5 transition-colors hover:text-sky";
  const icon = "size-[19px] shrink-0 text-sky";
  return (
      <footer className="on-dark bg-[#0b182c] pt-[clamp(48px,6vw,76px)] text-[#c9d4e4] max-md:pb-[calc(62px+env(safe-area-inset-bottom))]">
        <div className="wrap grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-[1.35fr_.6fr_1.15fr_1.5fr]">
          <div>
            <div className="mb-5"><Logo light /></div>
            <p className="max-w-[24em]">Kitchens, bathrooms, decks and full remodels in {towns.slice(0, -1).join(", ")} and {towns.at(-1)}.</p>
          </div>
          <div><h3 className="mb-2.5 text-xl text-white">Explore</h3>{explore.map(([h, t]) => <Link key={h} href={h} className={link}>{t}</Link>)}</div>
          <div><h3 className="mb-2.5 text-xl text-white">Contact</h3>
            <a href={TEL} className={link}><Phone aria-hidden className={icon} />{PHONE}</a>
            <span className={link.replace("hover:text-sky", "")}><Clock aria-hidden className={icon} />{HOURS}</span>
            <a href={MAPS_URL} target="_blank" rel="noopener" className={link}><MapPin aria-hidden className={icon} />Maryville, TN</a>
            <a href={MAPS_URL} target="_blank" rel="noopener" className={link}><Star aria-hidden className={icon} />{RATING} on Google ({REVIEW_COUNT} reviews)</a>
            <a href="#estimate" className={link}><FileText aria-hidden className={icon} />Request an estimate</a>
          </div>
          <div>
            <iframe src={MAP_EMBED} title="Map of Maryville, TN" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[230px] w-full rounded-xl border-0 bg-[#1c2f4e]" />
            <a href={MAPS_URL} target="_blank" rel="noopener" className="mt-2.5 flex w-fit items-center gap-1 text-base hover:text-sky">Open our Google listing<ArrowUpRight aria-hidden className="size-4" /></a>
          </div>
        </div>
        <div className="wrap mt-10 flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-[#23385a] py-6 text-base">
          <p>© {new Date().getFullYear()} {NAME}. All rights reserved.</p>
          <p>Developed by <b className="font-semibold text-white">Surendra</b></p>
        </div>
      </footer>
  );
}
