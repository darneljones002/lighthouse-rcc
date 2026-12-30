import { refuge } from "../data";

export default function Refuge() {
  return (
    <section id="refuge" aria-labelledby="refuge-heading" className="bg-paper">
      <div className="section-shell section-pad">
        <div className="grid items-end gap-5 lg:grid-cols-[1fr_.8fr]">
          <div>
            <p className="eyebrow">More than a name. A way of life.</p>
            <h2 id="refuge-heading" className="section-title mt-3 text-primary">{refuge.title}</h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-muted">{refuge.description}</p>
        </div>
        <div aria-hidden="true" className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {refuge.letters.map((item,i) => <div key={i} className="min-w-0 rounded-2xl bg-lavender px-3 py-7 text-center transition-colors hover:bg-gold-light">
            <span className="block font-display text-6xl leading-none text-primary sm:text-7xl">{item.letter}</span>
            <span className="mt-3 block break-words text-sm font-semibold text-primary">{item.word}</span>
          </div>)}
        </div>
        <p className="mt-7 max-w-4xl text-xl font-semibold leading-relaxed text-primary sm:text-2xl">{refuge.acronym}</p>
      </div>
    </section>
  );
}
