import type { ReactNode } from "react";
import { Mark } from "./Logo";

/** Top of the inner pages, with the logo's house rising from the lower edge. */
export function PageHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="on-dark relative overflow-hidden bg-char text-white">
      <Mark mono className="absolute -bottom-[150px] right-[max(-30px,calc((100vw-1240px)/2))] h-[430px] w-auto text-white/[.07] md:-bottom-[190px] md:h-[620px]" />
      <div className="wrap relative py-12 md:py-[72px]">
        <h1 className="max-w-[13em] text-[clamp(2.4rem,4.4vw,3.7rem)]">{title}</h1>
        <p className="mt-4 max-w-[34em] text-[1.14rem] text-[#d3dcea]">{children}</p>
      </div>
    </section>
  );
}
