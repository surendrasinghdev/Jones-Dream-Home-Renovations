/** Greg's house-and-J mark, redrawn from the logo on the company's Google listing. */
export function Mark({ className = "", mono }: { className?: string; mono?: boolean }) {
  const blue = mono ? "currentColor" : "#2f6fce", rust = mono ? "currentColor" : "#d07040";
  return (
    <svg viewBox="50 66 800 1176" aria-hidden="true" className={className}>
      <g fill={blue}>
        <path d="M668 72 672 150 610 225 308 598 210 605Z" />
        <path d="M471 488h49v47h-49zM533 488h49v47h-49zM471 548h49v47h-49zM533 548h49v47h-49zM379 751h54v53h-54zM447 751h54v53h-54zM379 816h54v54h-54zM447 816h54v54h-54z" />
      </g>
      <g fill={rust}>
        <path d="M670 152V1215Q560 1236 450 1235 250 1232 58 1158V1095Q130 1035 270 1033 360 1032 440 1052V1108Q330 1064 270 1063 225 1064 211 1084 270 1148 420 1148 520 1148 610 1137V225Z" />
        <path d="M705 148 761 192V1212H705ZM806 220 840 248V1208H806ZM208 625H565L466 698H300V926L208 992Z" />
      </g>
    </svg>
  );
}

export function Logo({ light, small }: { light?: boolean; small?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Mark className={`w-auto transition-[height] duration-300 ${small ? "h-12" : "h-12 xl:h-[74px]"}`} />
      <span className={`font-disp font-extrabold leading-[1.02] tracking-[-0.02em] ${small ? "text-[1.08rem]" : "text-[1.08rem] xl:text-[1.4rem]"} ${light ? "text-white" : "text-ink"}`}>
        Jones Dream Home<span className={`block ${light ? "text-sky" : "text-brand"}`}>Renovations</span>
      </span>
    </span>
  );
}
