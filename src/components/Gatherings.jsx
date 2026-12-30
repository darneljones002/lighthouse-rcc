import { church, gatherings } from "../data";
import { buildGatherings } from "../data";
import ZoomConnect from "./ZoomConnect";
import WorshipConnect from "./WorshipConnect";

const schedule = buildGatherings(gatherings, church);

export default function Gatherings() {
  return (
    <section id="gatherings" aria-labelledby="gatherings-heading" className="bg-white">
      <div className="section-shell section-pad">
        <div className="max-w-2xl">
          <h2 id="gatherings-heading" className="section-title text-primary">Make time for faith.</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">Join us throughout the week, in person or virtually. All times are Eastern.</p>
        </div>
        <div className="mt-10 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-4">
          {schedule.map(g => (
            <article id={`gathering-${g.id}`} key={g.id} className="flex min-w-0 flex-col rounded-2xl border border-primary/10 bg-cream p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-muted">{g.day} · {g.time}{g.virtual ? " · Virtual" : ""}</p>
              <h3 className="mt-4 font-display text-2xl text-ink">{g.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{g.description}</p>
              {g.inPerson ? (
                <WorshipConnect gathering={g} />
              ) : g.zoom ? (
                <ZoomConnect />
              ) : g.virtual ? (
                <div className="mt-6 space-y-4">
                  <a href="#contact" className="flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-4 py-3 text-center font-semibold text-white hover:bg-primary">Ask for meeting details</a>
                  <div className="rounded-lg border border-primary/10 bg-white/70 p-4">
                    <h4 className="font-semibold text-ink">Join online</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">Contact the church for the meeting link and call-in instructions for Wednesday's session.</p>
                  </div>
                </div>
              ) : g.call ? (
                <div className="mt-6">
                  <a className="font-semibold underline" href={`tel:+${church.conference.replace(/\D/g, "")}`}>{church.conference}</a>
                  <p className="mt-1 text-sm">Access code: {church.access}</p>
                </div>
              ) : (
                <a href="#contact" className="mt-6 font-semibold text-primary underline">Contact the church for details</a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
