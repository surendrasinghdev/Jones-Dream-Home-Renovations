import { Clock, MapPin, PhoneCall } from "lucide-react";
import type { Metadata } from "next";
import { EstimateForm } from "@/components/Estimate";
import { Steps } from "@/components/Sections";
import { HOURS, MAPS_URL, PHONE, TEL, towns } from "@/lib/data";

export const metadata: Metadata = { title: "Contact", description: "Call Greg Jones at (865) 315-7819 or request an estimate for a remodel in Maryville or Knoxville, TN." };

const ways = [
  [PhoneCall, "Call Greg", PHONE, TEL],
  [Clock, "Hours", HOURS, null],
  [MapPin, "On Google Maps", "Maryville, TN", MAPS_URL],
] as const;

export default function Page() {
  return (
    <>
      <section id="estimate" className="on-dark bg-brand">
        <div className="wrap grid gap-10 py-10 md:grid-cols-[1fr_1.1fr] md:gap-[clamp(28px,5vw,80px)] md:py-16">
          <div className="text-white">
            <h1 className="text-[clamp(2.4rem,4.4vw,3.7rem)]">Tell Greg about your house</h1>
            <p className="mt-4 text-[1.3rem]/normal font-semibold">A phone call is the quickest way to start.</p>
            <ul className="mt-9 grid gap-5">
              {ways.map(([Icon, t, v, href]) => (
                <li key={t}>{(() => {
                  const body = <><span className="grid size-14 shrink-0 place-items-center rounded-lg bg-ink"><Icon aria-hidden className="size-6" /></span>
                    <span className="min-w-0 leading-snug"><span className="block text-lg font-semibold">{t}</span><b className="block break-words text-[clamp(1.15rem,1.7vw,1.4rem)] font-bold group-hover:underline">{v}</b></span></>;
                  return href ? <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })} className="group flex items-center gap-4">{body}</a> : <div className="flex items-center gap-4">{body}</div>;
                })()}</li>
              ))}
            </ul>
            <p className="mt-9 max-w-[30em] text-lg"><b className="block font-bold">Areas served</b>{towns.slice(0, -1).join(", ")} and {towns.at(-1)}</p>
          </div>
          <EstimateForm />
        </div>
      </section>
      <Steps />
    </>
  );
}
