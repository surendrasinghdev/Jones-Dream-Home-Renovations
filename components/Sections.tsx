import Link from "next/link";
import { Hammer, HardHat, MapPin, Star } from "lucide-react";
import { RATING, REVIEW_COUNT, img } from "@/lib/data";
import { Arrow, btn } from "./ui";

const facts = [
  [Star, `${RATING} on Google`, `From ${REVIEW_COUNT} reviews`],
  [HardHat, "Over 22 years", "Of building experience"],
  [Hammer, "Twelve services", "Inside and outside the house"],
  [MapPin, "Maryville and Knoxville", "Plus eight towns nearby"],
] as const;

export function Trust() {
  return (
    <ul className="wrap mb-14 grid grid-cols-2 gap-x-6 gap-y-6 md:mb-20 xl:grid-cols-4">
      {facts.map(([Icon, title, text]) => (
        <li key={title} className="flex items-center gap-4 max-md:flex-col max-md:items-start max-md:gap-2.5">
          <span className="grid size-[52px] shrink-0 place-items-center rounded-lg bg-[#e4edf9] text-brand"><Icon aria-hidden className="size-6" /></span>
          <span className="leading-snug"><b className="block font-disp text-[1.18rem]/tight font-semibold">{title}</b><span className="text-base text-mid">{text}</span></span>
        </li>
      ))}
    </ul>
  );
}

export function About({ page }: { page?: boolean }) {
  return (
    <section id="about" className="bg-pale">
      <div className="mx-auto grid max-w-[1600px] md:grid-cols-2">
        <img src={img("crew-painting.webp")} loading={page ? undefined : "lazy"} alt="A crew member in a Jones Construction and Remodeling shirt rolling paint high on a wall"
          className="h-[112vw] w-full object-cover object-[50%_35%] md:h-full md:max-h-[820px]" />
        <div className="flex items-center px-[clamp(18px,4vw,48px)] py-12 md:px-[clamp(32px,6vw,96px)] md:py-20">
          <div className="max-w-[520px]">
            {page ? <h1 className="text-[clamp(2.4rem,4.4vw,3.7rem)]">Greg Jones and crew</h1> : <h2>Greg Jones and crew</h2>}
            <p className="mb-4 mt-3.5 text-[1.16rem] font-medium">The people behind Jones Dream Home Renovations in Maryville.</p>
            <p className="mb-4">Greg has more than 22 years in the trade. His crew frames walls, hangs drywall, sets tile, lays floors and builds decks, so one company can take a room from bare studs to fresh paint.</p>
            <p>Some customers know the business as Jones Construction, the name on the crew’s shirts.</p>
            <blockquote className="mt-6 border-l-4 border-brand pl-5 font-disp text-2xl/[1.3] font-medium">“Mr Jones and his crew worked very hard and completed the job in a timely manner.”<footer className="mt-2 font-sans text-base text-mid">Jannette Shyne, Google review</footer></blockquote>
            {!page && <Link href="/about/" className={btn("ink", "mt-7")}>More about us<Arrow /></Link>}
          </div>
        </div>
      </div>
    </section>
  );
}

const notes = [
  ["Talking to them", "Great communication, easy to contact with quick response.", "Kayla Allen"],
  ["Having them in the house", "Mr Jones and his crew were very polite.", "Jannette Shyne"],
  ["The finished job", "High quality work in timely manner. Easy to work with", "Beau Camia"],
];

/** Working with the crew, told by customers. */
export function Steps() {
  return (
    <section className="section-y">
      <div className="wrap">
        <h2 data-rv className="mb-9 md:mb-12">What customers noticed</h2>
        <ul className="grid gap-9 md:grid-cols-3 md:gap-8 xl:gap-12">
          {notes.map(([t, q, n]) => (
            <li key={t} data-rv className="border-t-4 border-brand pt-5">
              <h3 className="mb-2.5 text-[1.6rem]">{t}</h3>
              <p className="mb-3 text-[#3f4c60]">“{q}”</p>
              <p className="font-semibold">{n}<span className="block text-base font-normal text-mid">Google review</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
