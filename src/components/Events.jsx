import { useEffect, useRef, useState } from "react";
import { anniversary, gatherings, weeklyMinistries } from "../data";

const sunday = gatherings.find(g => g.inPerson);
const events = [
  { title: "Sunday Worship", when: "Every Sunday", time: sunday.time, description: "Gather with us for worship, preaching and fellowship.", href: "#gathering-sunday-worship", tone: "bg-primary text-white", label: "In person" },
  ...weeklyMinistries.map((m, i) => ({title:m.title, when:`Every ${m.day}`, time:m.time, description:m.description, href:`#gathering-${m.id}`, tone: ["bg-lavender text-primary","bg-gold text-deep","bg-sand text-primary"][i], label:"Virtual"})),
  {title:anniversary.title, when:anniversary.recurrence, time:"", description:anniversary.description, href:"#anniversary", tone:"bg-deep text-white", label:"Annual gathering"},
];

export default function Events() {
  const rail = useRef(null);
  const [edges, setEdges] = useState({start:true,end:false});
  const update = () => {
    const r = rail.current;
    if (r) setEdges({start:r.scrollLeft <= 4, end:r.scrollLeft >= r.scrollWidth - r.clientWidth - 4});
  };
  useEffect(() => {
    update();
    const r = rail.current;
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    if (r) ro?.observe(r);
    window.addEventListener("resize", update);
    return () => { ro?.disconnect(); window.removeEventListener("resize", update); };
  }, []);
  function move(direction) {
    const el = rail.current;
    if (!el) return;
    const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0;
    const width = el.firstElementChild?.getBoundingClientRect().width || el.clientWidth;
    el.scrollBy({left:direction*(width+gap), behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  }
  return (
    <section id="events" aria-labelledby="events-heading" className="bg-cream">
      <div className="section-shell section-pad">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <h2 id="events-heading" className="section-title text-primary">Coming up at Lighthouse.</h2>
            <p className="mt-4 leading-relaxed text-muted">Find a time to worship, grow in faith and connect throughout the week. All weekly times are Eastern.</p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Previous events" aria-controls="event-rail" disabled={edges.start} onClick={() => move(-1)} className="grid size-12 place-items-center rounded-full border border-primary/25 text-xl text-primary hover:bg-lavender disabled:cursor-default disabled:opacity-35">←</button>
            <button type="button" aria-label="Next events" aria-controls="event-rail" disabled={edges.end} onClick={() => move(1)} className="grid size-12 place-items-center rounded-full border border-primary/25 text-xl text-primary hover:bg-lavender disabled:cursor-default disabled:opacity-35">→</button>
          </div>
        </div>
        <ul id="event-rail" ref={rail} onScroll={update} className="event-carousel mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:gap-5" aria-label="Upcoming recurring church events">
          {events.map(e => <li key={e.title} className="min-w-0">
            <a href={e.href} className="group block h-full overflow-hidden rounded-2xl border border-primary/10 bg-white transition-shadow hover:shadow-lg">
              <div className={`relative isolate flex min-h-52 flex-col justify-between overflow-hidden p-6 sm:p-7 ${e.tone}`}>
                <div aria-hidden="true" className="absolute -right-9 -top-10 -z-10 size-48 rounded-full border-[35px] border-current opacity-[.08] transition-transform duration-500 group-hover:scale-110"/>
                <p className="text-xs font-bold uppercase tracking-wider opacity-85">{e.when}</p>
                <div>
                  <h3 className="font-display text-3xl leading-tight">{e.title}</h3>
                  {e.time && <p className="mt-3 text-lg font-semibold">{e.time}</p>}
                </div>
              </div>
              <div className="flex min-h-40 flex-col justify-between p-5 sm:p-6">
                <p className="text-sm leading-relaxed text-muted">{e.description}</p>
                <div className="mt-4 flex items-center justify-between gap-2 text-sm font-bold text-primary"><span>{e.label}</span><span>Details ↗</span></div>
              </div>
            </a>
          </li>)}
        </ul>
      </div>
    </section>
  );
}
