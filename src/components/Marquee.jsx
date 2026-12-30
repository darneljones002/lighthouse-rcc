import { useState } from "react";

const messages = ["Sunday worship · 10:00 AM", "Monroe, Georgia", "Our doors are open", "Plan your visit"];

export default function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`marquee-shell relative flex items-center overflow-hidden bg-deep text-gold ${paused ? "marquee-paused" : ""}`}>
      <a href="#visit" className="block min-w-0 flex-1 overflow-hidden py-2.5 focus-visible:outline-offset-[-3px]" aria-label="Sunday worship at 10 AM in Monroe. Plan your visit.">
        <div className="marquee-track flex w-max animate-marquee motion-reduce:hidden" aria-hidden="true">
          {[0,1].map(half => (
            <div key={half} className="flex shrink-0 whitespace-nowrap">
              {Array.from({length: 4}, (_, r) => messages.map((item, i) => (
                <span key={`${r}-${i}`} className="flex items-center gap-7 px-4 text-[11px] font-bold uppercase tracking-[.15em]">
                  {item}<span className="text-gold/50" aria-hidden="true">✦</span>
                </span>
              )))}
            </div>
          ))}
        </div>
        <p className="hidden px-3 text-center text-xs font-bold motion-reduce:block">Sunday worship · 10 AM · Plan your visit</p>
      </a>
      <button type="button" onClick={() => setPaused(v => !v)} aria-label={paused ? "Resume announcements" : "Pause announcements"} className="relative z-10 grid h-9 w-11 shrink-0 place-items-center border-l border-white/15 bg-deep text-gold motion-reduce:hidden">
        {paused ? <span aria-hidden="true">▶</span> : <span aria-hidden="true" className="font-bold">Ⅱ</span>}
      </button>
    </div>
  );
}
