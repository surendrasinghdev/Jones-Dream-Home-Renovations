"use client";
import { ChevronDown, Clock, MapPin, PhoneCall } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HOURS, MAPS_URL, NAME, PHONE, RATING, REVIEW_COUNT, TEL, exterior, interior, nav } from "@/lib/data";
import { Logo } from "./Logo";
import { MegaMenu } from "./MegaMenu";
import { serviceIcons } from "./icons";
import { Arrow, Stars, btn } from "./ui";

export function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [sub, setSub] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const path = usePathname();
  const current = path.match(/^\/services\/([^/]+)/)?.[1];

  // Short delays: a pointer passing over does not open the menu, and a small slip does not close it
  const point = (on: boolean, e: { pointerType: string }) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMega(on), on ? 90 : 220);
  };
  const close = () => { clearTimeout(timer.current); setOpen(false); setMega(false); };
  useEffect(close, [path]);

  useEffect(() => {
    const onScroll = () => setStuck(scrollY > 40);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setMega(false));
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-30 bg-white transition-shadow duration-300 ${stuck || open || mega ? "shadow-[0_1px_0_#d6deea,0_10px_28px_rgb(14_31_56/0.08)]" : ""}`}>
      <p className="flex h-10 items-center justify-center bg-ink px-4 text-center text-[13px]/[1.25] font-medium text-white sm:h-8">Design concept for {NAME}. Not the live website.</p>
      <div className={`wrap flex h-[72px] items-center gap-3 transition-[height] duration-300 xl:gap-6 2xl:gap-8 ${stuck ? "xl:h-[84px]" : "xl:h-[124px]"}`}>
        <Link href="/" onClick={close} aria-label={`${NAME}, home`} className="shrink-0"><Logo small={stuck} /></Link>

        <div className="ml-auto min-w-0 xl:ml-0 xl:flex-1 xl:border-x xl:border-line xl:px-6 2xl:px-8">
          <div className={`hidden items-center gap-7 overflow-hidden border-line transition-all duration-300 xl:flex ${stuck ? "h-0 opacity-0" : "h-[50px] border-b opacity-100"}`} inert={stuck}>
            <a href={MAPS_URL} target="_blank" rel="noopener" className="flex items-center gap-2.5 text-base hover:text-brand"><span className="[&_span]:!text-brand"><Stars /></span>{RATING} on Google ({REVIEW_COUNT})</a>
            <span className="ml-auto flex items-center gap-2 text-base"><MapPin aria-hidden className="size-[18px] text-brand" />Maryville, TN</span>
            <span className="flex items-center gap-2 text-base"><Clock aria-hidden className="size-[18px] text-brand" />{HOURS}</span>
          </div>
          <div className="flex h-[70px] items-center justify-between gap-4">
            <nav id="nav" aria-label="Main" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col bg-white px-[clamp(18px,4vw,48px)] pb-6 pt-2 shadow-[0_20px_30px_rgb(14_31_56/0.12)] max-xl:max-h-[calc(100dvh-112px)] max-xl:overflow-y-auto max-xl:overscroll-contain max-md:pb-[90px] xl:static xl:flex xl:flex-row xl:gap-4 xl:p-0 2xl:gap-6 xl:shadow-none`}>
              {nav.map(([href, label]) => {
                const on = path.startsWith(href);
                const link = <Link key={href} href={href} onClick={close} aria-current={path === href ? "page" : undefined} className={`flex-1 whitespace-nowrap border-line py-3.5 text-xl font-medium transition-colors xl:border-b-2 xl:py-1.5 xl:text-base ${href === "/services/" ? "" : "max-xl:border-b"} ${on ? "xl:border-brand" : "xl:border-transparent xl:hover:border-brand"}`}>{label}</Link>;
                if (href !== "/services/") return link;
                return (
                  <div key={href} onPointerEnter={(e) => point(true, e)} onPointerLeave={(e) => point(false, e)} className="flex flex-wrap items-center max-xl:border-b max-xl:border-line xl:-my-5 xl:py-5">
                    {link}
                    <button type="button" aria-label="Show all services" aria-expanded={mega} aria-controls="mega" onClick={() => setMega(!mega)} className="hidden size-7 place-items-center rounded xl:grid"><ChevronDown aria-hidden className={`size-[18px] transition-transform duration-200 ${mega ? "rotate-180" : ""}`} /></button>
                    <button type="button" aria-label="Show all services" aria-expanded={sub} aria-controls="sub" onClick={() => setSub(!sub)} className="grid size-12 place-items-center rounded-lg bg-pale xl:hidden"><ChevronDown aria-hidden className={`size-6 transition-transform duration-200 ${sub ? "rotate-180" : ""}`} /></button>
                    <div id="sub" className={`w-full pb-4 xl:hidden ${sub ? "" : "hidden"}`}>
                      {([["Inside", interior], ["Outside and structure", exterior]] as const).map(([t, items]) => (
                        <div key={t} className="mb-2">
                          <p className="mb-1 mt-2 font-disp text-lg font-semibold">{t}</p>
                          <div className="grid grid-cols-2 gap-x-3">
                            {items.map(({ id: s, name: n }) => {
                              const Icon = serviceIcons[s];
                              return <Link key={s} href={`/services/${s}/`} onClick={close} className="flex min-h-12 items-center gap-2.5 leading-tight"><Icon aria-hidden className="size-5 shrink-0 text-brand" />{n}</Link>;
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </nav>
            <a href="#estimate" onClick={close} className={btn("ink", "min-h-12 px-5 max-sm:hidden")}>Get an estimate<Arrow /></a>
          </div>
        </div>

        <a href={TEL} className="group flex shrink-0 items-center gap-3">
          <span className="grid size-11 place-items-center rounded-lg bg-brand text-white transition-colors group-hover:bg-brand-dark xl:size-[52px]"><PhoneCall aria-hidden className="size-5 xl:size-6" /></span>
          <span className="sr-only leading-tight xl:not-sr-only"><span className="block text-[15px] text-mid">Call us today</span><b className="text-lg font-bold">{PHONE}</b></span>
        </a>
        <button type="button" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={() => setOpen(!open)} className="-mr-2 grid size-12 place-content-center gap-2 xl:hidden">
          <i className={`h-[2.5px] w-[26px] bg-ink transition ${open ? "translate-y-[5.25px] rotate-45" : ""}`} />
          <i className={`h-[2.5px] w-[26px] bg-ink transition ${open ? "-translate-y-[5.25px] -rotate-45" : ""}`} />
        </button>
      </div>
      <div onPointerEnter={(e) => point(true, e)} onPointerLeave={(e) => point(false, e)}><MegaMenu key={path} open={mega} current={current} /></div>
    </header>
  );
}
