import churchPhoto from "../assets/church-exterior.webp";
import { history } from "../data";

export default function ChurchHistory() {
  return (
    <section id="history" aria-labelledby="history-heading" className="bg-cream">
      <div className="section-shell section-pad grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:self-start">
          <h2 id="history-heading" className="section-title text-primary">A journey of faith and faithfulness.</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">Before we had a building, we had a purpose. Our story is one of trusting God, serving our neighbors and finding a place to call home.</p>
          <figure className="mt-8 overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-sm">
            <img src={churchPhoto} alt="Lighthouse Refuge Christian Church exterior, with its white steeple and red brick entrance" width={360} height={640} loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
            <figcaption className="border-t border-primary/10 px-5 py-4 text-sm text-muted">Our historic church home, built in 1850. Worship began here in September 2017.</figcaption>
          </figure>
          <a href="#leadership" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4">Meet our pastor <span aria-hidden="true">→</span></a>
        </div>
        <ol className="relative ml-2 space-y-0 border-l border-primary/20 pl-7 sm:pl-9">
          {history.map((item, i) => (
            <li key={item.title} className={i === history.length - 1 ? "relative" : "relative pb-10"}>
              <span aria-hidden="true" className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-4 border-cream bg-primary ring-1 ring-primary sm:-left-[45px]" />
              <p className="text-sm font-semibold text-primary">{item.date}</p>
              <h3 className="mt-2 font-display text-2xl text-ink">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
