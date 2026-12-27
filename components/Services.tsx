"use client";
import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import { exterior, findService, img, interior, type Service } from "@/lib/data";
import { useEstimate } from "./Estimate";
import { Arrow, Head, btn } from "./ui";

export function Services() {
  const [id, setId] = useState("kitchens");
  const { update } = useEstimate();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { name, text, list: included, photo } = findService(id);

  // Mouse: hovering previews. Touch and keyboard: tap or press.
  const hover = (s: string) => {
    clearTimeout(timer.current);
    if (matchMedia("(hover: hover) and (min-width: 1280px)").matches) timer.current = setTimeout(() => setId(s), 90);
  };
  const press = (s: string, e: MouseEvent<HTMLButtonElement>) => {
    setId(s);
    const b = e.currentTarget, row = b.parentElement!;
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: b.offsetLeft - row.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
  };

  const list = (title: string, items: Service[], right?: boolean) => (
    <div role="group" aria-label={title} data-rv className="flex min-w-0 flex-col">
      <h3 className={`mb-2.5 text-lg text-sky ${right ? "xl:text-right" : ""}`}>{title}</h3>
      <div className="no-bar max-md:-mx-[18px] max-md:flex max-md:gap-2 max-md:overflow-x-auto max-md:px-[18px] max-md:py-1 md:grid md:flex-1" onMouseLeave={() => clearTimeout(timer.current)}>
        {items.map(({ id: s, name: n }) => {
          const on = s === id;
          return (
            <button key={s} type="button" aria-pressed={on} onMouseEnter={() => hover(s)} onClick={(e) => press(s, e)}
              className={`font-disp font-medium transition-[color,padding,background-color] duration-200 max-md:min-h-12 max-md:shrink-0 max-md:rounded-lg max-md:border max-md:px-4 max-md:text-[1.1rem] md:border-b md:py-2.5 md:text-[clamp(1.2rem,1.8vw,1.5rem)] ${right ? "md:text-left xl:text-right" : "md:text-left"} ${on
                ? `max-md:border-brand max-md:bg-brand max-md:font-bold max-md:text-white md:border-sky md:text-sky ${right ? "md:pl-3 xl:pl-0 xl:pr-3" : "md:pl-3"}`
                : "border-[#4a5f83] text-[#d3dcea] hover:text-white md:border-[#34486a]"}`}>{n}</button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section id="services" className="on-dark section-y bg-char text-white">
      <div className="wrap">
        <Head title="What the crew takes on" light>Twelve kinds of work, from one new vanity to a whole house. Pick one to see a photo.</Head>
        <div className="grid gap-[18px] md:grid-cols-2 md:gap-8 xl:grid-cols-[1fr_minmax(0,470px)_1fr] xl:gap-12">
          {list("Inside", interior)}
          <div data-rv className="overflow-hidden rounded-xl bg-white text-ink max-md:order-3 md:max-xl:order-first md:max-xl:col-span-2 md:max-xl:grid md:max-xl:grid-cols-2">
            <div className="aspect-[1/.8] overflow-hidden bg-mid xl:aspect-[1/.86]"><img key={id} src={img(`${photo}.webp`)} alt={`${name} work by Jones Dream Home Renovations`} className="size-full animate-fade object-cover" /></div>
            <div className="p-6" aria-live="polite">
              <h4 className="mb-2 text-[1.7rem]">{name}</h4>
              <p className="mb-3">{text}</p>
              <p className="mb-5 text-base text-mid">{included.join(", ")}</p>
              <a href="#estimate" onClick={() => update({ service: name })} className={btn("brand", "w-full")}>Request an estimate<Arrow /></a>
              <Link href={`/services/${id}/`} className="mt-3 flex min-h-11 items-center justify-center font-bold underline decoration-brand decoration-2 underline-offset-4">See photos of this work</Link>
            </div>
          </div>
          {list("Outside and structure", exterior, true)}
        </div>
      </div>
    </section>
  );
}
