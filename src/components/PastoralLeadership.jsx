import portrait from "../assets/pastor-rodrick-beard.webp";
import { pastor } from "../data";

export default function PastoralLeadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-heading" className="bg-white">
      <div className="section-shell section-pad grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-primary/10 bg-lavender shadow-sm">
          <img src={portrait} alt="Portrait of Pastor Rodrick L. Beard" width={1500} height={1970} loading="lazy" className="h-auto w-full object-contain" />
        </figure>
        <div>
          <h2 id="leadership-heading" className="section-title text-primary">Meet our pastor.</h2>
          <h3 className="mt-5 font-display text-2xl text-ink sm:text-3xl">{pastor.name}</h3>
          <p className="mt-2 font-semibold text-muted">{pastor.role}</p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{pastor.description}</p>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">We invite you to worship with us and experience a community rooted in faith, fellowship and the love of Christ.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#visit" className="action action-primary">Plan your first visit</a>
            <a href="#contact" className="action action-outline">Contact the church</a>
          </div>
        </div>
      </div>
    </section>
  );
}
