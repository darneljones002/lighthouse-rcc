import { useEffect, useRef, useState } from "react";
import ChurchLogo from "./ChurchLogo";
import { ministryGroups, weeklyMinistries } from "../data";

const menus = {
  About: [
    ["Our mission", "#mission"], ["What REFUGE means", "#refuge"],
    ["Our history", "#history"], ["Pastoral leadership", "#leadership"]
  ],
  Connect: [
    ["Weekly gatherings", "#gatherings"], ["Coming up", "#events"],
    ["Worship online", "#watch"], ["Contact the church", "#contact"]
  ],
  Ministries: [
    ...weeklyMinistries.map(m => [m.title, `#gathering-${m.id}`]),
    ...ministryGroups.flatMap(g => g.items.map(m => [m.title, `#ministry-${m.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`])),
    ["Church anniversary", "#anniversary"]
  ],
};

function Chevron({ open }) {
  return <span aria-hidden="true" className={`inline-block text-[.8em] transition-transform ${open ? "rotate-180" : ""}`}>⌄</span>;
}

export default function Navbar() {
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const root = useRef(null);
  const mobileButton = useRef(null);
  const desktopButtons = useRef({});
  const close = () => { setOpen(null); setMobile(false); };

  useEffect(() => {
    const outside = e => { if (!root.current?.contains(e.target)) close(); };
    const mq = window.matchMedia("(min-width: 80rem)");
    const resize = () => close();
    document.addEventListener("pointerdown", outside);
    mq.addEventListener("change", resize);
    return () => { document.removeEventListener("pointerdown", outside); mq.removeEventListener("change", resize); };
  }, []);

  function handleEscape(e) {
    if (e.key !== "Escape") return;
    if (mobile) { setMobile(false); mobileButton.current?.focus(); }
    if (open) { desktopButtons.current[open]?.focus(); setOpen(null); }
  }

  return (
    <header ref={root} className="sticky top-0 z-50 border-b border-primary/10 bg-paper/95 backdrop-blur-lg" onKeyDown={handleEscape} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null); }}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-paper focus:p-3 focus:text-deep">Skip to content</a>
      <div className="section-shell relative flex min-h-[76px] items-center justify-between gap-4 py-2.5">
        <a href="#home" onClick={close} aria-label="Lighthouse Refuge Christian Church home" className="shrink-0">
          <ChurchLogo />
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
          <a href="#visit" onClick={close} className="nav-link">Sundays</a>
          {Object.keys(menus).map(name => (
            <div key={name}>
              <button ref={el => { desktopButtons.current[name] = el; }} type="button" aria-expanded={open === name} aria-controls={`menu-${name.toLowerCase()}`}
                onClick={() => setOpen(v => v === name ? null : name)} className={`nav-link flex items-center gap-1.5 ${open === name ? "text-primary" : ""}`}>
                {name} <Chevron open={open === name} />
              </button>
              <div id={`menu-${name.toLowerCase()}`} inert={open !== name} aria-hidden={open !== name}
                className={`nav-panel absolute inset-x-0 top-full hidden border-t border-primary/10 bg-white transition-[opacity,transform,visibility] duration-250 xl:block ${open === name ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
                <div className="section-shell grid grid-cols-[1fr_17rem] gap-10 py-7">
                  <ul className="grid grid-cols-2 content-start gap-1">
                    {menus[name].map(([label,href]) => <li key={href}><a href={href} onClick={close} className="block rounded-lg px-3 py-3 text-sm font-semibold text-ink hover:bg-lavender hover:text-primary">{label} <span aria-hidden="true" className="ml-1 text-gold-dark">↗</span></a></li>)}
                  </ul>
                  <a href="#visit" onClick={close} className="rounded-xl bg-primary p-5 text-white hover:bg-deep">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold">Your first Sunday</span>
                    <p className="mt-2 font-display text-xl">You're welcome here.</p>
                    <p className="mt-2 text-sm text-white/85">Sundays at 10 AM</p>
                    <span className="mt-4 block text-sm font-semibold text-gold">Plan a visit →</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
          <a href="#watch" onClick={close} className="nav-link">Watch online</a>
          <a href="#events" onClick={close} className="nav-link">Events</a>
          <a href="#visit" onClick={close} className="action action-primary whitespace-nowrap">Plan a visit <span aria-hidden="true">↗</span></a>
        </nav>
        <button ref={mobileButton} type="button" aria-expanded={mobile} aria-controls="lrcc-mobile-nav" onClick={() => { setMobile(v => !v); setOpen(null); }}
          className="flex min-h-12 shrink-0 items-center gap-2 rounded-full border border-primary/20 px-4 text-sm font-bold text-primary xl:hidden">
          <span aria-hidden="true">{mobile ? "×" : "☰"}</span>{mobile ? "Close" : "Menu"}
        </button>
      </div>
      <div id="lrcc-mobile-nav" inert={!mobile} aria-hidden={!mobile}
        className={`grid overflow-hidden transition-[grid-template-rows,visibility] duration-300 xl:hidden ${mobile ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
        <div className="min-h-0 overflow-hidden">
          <nav aria-label="Mobile navigation" className="max-h-[68dvh] overflow-y-auto border-t border-primary/10 bg-paper px-5 py-3">
            <a href="#visit" onClick={close} className="block border-b border-primary/10 py-3 font-bold text-primary">Sundays</a>
            {Object.entries(menus).map(([name, links]) => (
              <details key={name} className="border-b border-primary/10">
                <summary className="cursor-pointer py-3 font-bold text-primary">{name}</summary>
                <div className="pb-3 pl-3">{links.map(([label,href]) => <a key={href} href={href} onClick={close} className="block rounded-lg px-3 py-2.5 text-sm hover:bg-lavender">{label}</a>)}</div>
              </details>
            ))}
            <a href="#watch" onClick={close} className="block border-b border-primary/10 py-3 font-bold text-primary">Watch online</a>
            <a href="#events" onClick={close} className="block py-3 font-bold text-primary">Events</a>
            <a href="#visit" onClick={close} className="action action-primary mb-3 mt-2 w-full">Plan a visit</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
