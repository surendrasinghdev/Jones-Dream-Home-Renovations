"use client";
import Link from "next/link";
import { useState } from "react";
import { exterior, findService, img, interior, type Service } from "@/lib/data";
import { serviceIcons } from "./icons";
import { Arrow, btn } from "./ui";

/** Desktop services menu. Pointing at a service shows its photo. */
export function MegaMenu({ open, current }: { open: boolean; current?: string }) {
  const [id, setId] = useState(current ?? "kitchens");
  const { name, text, photo } = findService(id);
  const list = (title: string, items: Service[]) => (
    <div>
      <p className="mb-2.5 px-3 font-disp text-lg font-semibold">{title}</p>
      <ul>
        {items.map(({ id: s, name: n }) => {
          const Icon = serviceIcons[s];
          return (
            <li key={s}>
              <Link href={`/services/${s}/`} aria-current={s === current ? "page" : undefined} onMouseEnter={() => setId(s)} onFocus={() => setId(s)}
                className={`flex items-center gap-3.5 rounded-lg px-3 py-2 font-medium transition-colors ${s === id ? "bg-pale" : ""}`}>
                <span className={`grid size-9 shrink-0 place-items-center rounded-md transition-colors ${s === id ? "bg-brand text-white" : "bg-[#e4edf9] text-brand"}`}><Icon aria-hidden className="size-5" /></span>{n}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
  return (
    <div id="mega" inert={!open} className={`absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-[0_30px_50px_rgb(14_31_56/0.18)] transition-[opacity,translate,visibility] duration-200 xl:block ${open ? "" : "invisible -translate-y-2 opacity-0"}`}>
      <div className="wrap grid max-h-[calc(100dvh-156px)] grid-cols-[1fr_1fr_1.55fr] gap-8 overflow-y-auto py-7">
        {list("Inside", interior)}
        {list("Outside and structure", exterior)}
        <div className="grid grid-cols-[minmax(0,290px)_1fr] items-center gap-7 border-l border-line pl-9">
          <div className="aspect-[4/5] overflow-hidden rounded-xl bg-pale"><img key={id} src={img(`${photo}.webp`)} alt="" loading="lazy" className="size-full animate-fade object-cover" /></div>
          <div>
            <p className="font-disp text-[1.7rem]/[1.1] font-semibold">{name}</p>
            <p className="mb-5 mt-2.5 min-h-[7.8em] text-base/[1.55] text-mid">{text}</p>
            <Link href={`/services/${id}/`} tabIndex={-1} aria-hidden="true" className={btn("brand", "px-5")}>See the work<Arrow /></Link>
            <Link href="/services/" className="mt-3 flex min-h-11 w-fit items-center font-bold underline decoration-brand decoration-2 underline-offset-4">All services</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
