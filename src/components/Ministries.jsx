import { weeklyMinistries, ministryGroups, anniversary } from "../data";

function MinistryCard({ title, description, label, action, href }) {
  return (
    <article id={`ministry-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="flex h-full flex-col rounded-2xl border border-primary/10 bg-white p-6 transition-shadow hover:shadow-md">
      {label && <p className="text-xs font-semibold uppercase tracking-wider text-primary">{label}</p>}
      <h4 className="mt-2 font-display text-2xl text-ink">{title}</h4>
      <p className="mt-3 leading-relaxed text-muted">{description}</p>
      <a href={href} className="mt-auto pt-5 font-semibold text-primary underline underline-offset-4">{action} <span aria-hidden="true">→</span></a>
    </article>
  );
}

export default function Ministries() {
  return (
    <section id="ministries" aria-labelledby="ministries-heading" className="bg-lavender">
      <div className="section-shell section-pad">
        <div className="max-w-3xl">
          <h2 id="ministries-heading" className="section-title text-primary">Find your place to grow and serve.</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">From weekly Bible study to caring for our neighbors and strengthening families, discover ways to deepen your faith and connect with the Lighthouse community.</p>
        </div>

        <h3 className="mt-10 font-display text-2xl text-primary">Growing in faith</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {weeklyMinistries.map(m => (
            <MinistryCard key={m.id} title={m.title} description={m.description} label={`${m.day} · ${m.time} ET · Virtual`} action="View gathering" href={`#gathering-${m.id}`} />
          ))}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {ministryGroups.map(group => (
            <div key={group.title}>
              <h3 className="font-display text-2xl text-primary">{group.title}</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {group.items.map(m => <MinistryCard key={m.title} {...m} />)}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted">For counseling questions, please contact the church for availability and next steps. Avoid sending sensitive personal information by ordinary email.</p>

        <div id="anniversary" className="mt-12 overflow-hidden rounded-3xl bg-deep text-white">
          <div className="grid items-center gap-6 p-7 sm:p-10 md:grid-cols-[auto_1fr] md:gap-10">
            <div className="w-36 rounded-xl border border-gold/30 bg-primary p-5 text-center sm:w-40">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">September</p>
              <p className="mt-1 font-display text-3xl text-white">3rd</p>
              <p className="mt-1 text-sm text-white/80">Sunday</p>
            </div>
            <div>
              <h3 className="font-display text-3xl text-gold">{anniversary.title}</h3>
              <p className="mt-2 font-semibold">{anniversary.recurrence}</p>
              <p className="mt-3 max-w-2xl leading-relaxed text-white/85">{anniversary.description}</p>
              <a href="#contact" className="mt-5 inline-flex min-h-12 items-center rounded-full bg-gold px-5 py-3 font-semibold text-deep hover:bg-gold-light">Ask about anniversary plans</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
