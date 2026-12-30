import { church, gatherings } from "../data";
import WelcomeDialog from "./WelcomeDialog";

const sunday = gatherings.find(g => g.inPerson);
const phoneHref = `tel:+1${church.phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "")}`;

export function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-heading" className="bg-deep text-white">
      <div className="section-shell section-pad grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="eyebrow text-gold!">Join us in Monroe and online</p>
          <h2 id="visit-heading" className="mt-3 font-display text-[clamp(4rem,10vw,8.25rem)] font-black leading-[.9] tracking-[-.065em]!">Sunday<span className="text-gold">.</span></h2>
          <p className="mt-5 text-2xl font-bold text-gold sm:text-3xl">{sunday.time} <span className="text-base font-medium text-white/75">Eastern</span></p>
        </div>
        <div className="border-white/20 md:border-l md:pl-10 lg:pl-16">
          <h3 className="font-display text-2xl sm:text-3xl">There is a place for you here.</h3>
          <p className="mt-4 max-w-xl leading-relaxed text-white/80">Whether you are exploring faith or looking for a church home, we invite you to join us for Sunday worship.</p>
          <address className="mt-5 not-italic text-white">{church.address}</address>
          <p className="mt-2 text-sm text-white/75">Communion is observed on the first Sunday.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={church.directions} target="_blank" rel="noopener noreferrer" className="action action-gold">Get directions ↗</a>
            <WelcomeDialog />
            <a href={phoneHref} className="action action-outline-light">Call the church</a>
          </div>
          <p className="mt-5 text-sm text-white/70">Questions about your first visit, accessibility or children? <a href="#contact" className="underline underline-offset-3">Contact us before you arrive.</a></p>
        </div>
      </div>
    </section>
  );
}

export function Mission() {
  return (
    <section id="mission" aria-labelledby="mission-heading" className="bg-cream">
      <div className="section-shell section-pad grid items-center gap-9 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
        <div>
          <p className="eyebrow">Our mission · Matthew 28:19–20</p>
          <h2 id="mission-heading" className="section-title mt-4">Faith that shapes everyday life.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">Rooted in the Great Commission (Matthew 28:19–20), Lighthouse Refuge seeks to help believers become devoted followers of Jesus through worship, teaching and living out Scripture.</p>
          <a href="#history" className="mt-7 inline-flex items-center gap-2 font-bold text-primary underline underline-offset-4">Read our story <span aria-hidden="true">↗</span></a>
        </div>
        <div className="rounded-3xl bg-lavender p-7 sm:p-10">
          <div className="mb-6 h-1 w-12 rounded-full bg-gold-dark" aria-hidden="true"/>
          <p className="font-display text-3xl leading-tight text-primary sm:text-4xl">Make disciples.<br/>Share the Word.<br/>Live like Christ.</p>
          <p className="mt-5 leading-relaxed text-muted">Our purpose is to strengthen commitment to God's Word, will and way.</p>
        </div>
      </div>
    </section>
  );
}

export function Watch() {
  return (
    <section id="watch" aria-labelledby="watch-heading" className="bg-paper">
      <div className="section-shell section-pad">
        <div className="grid overflow-hidden rounded-3xl bg-lavender md:grid-cols-2">
          <div className="relative isolate flex min-h-64 flex-col justify-end overflow-hidden bg-primary p-8 text-white sm:p-11">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 size-80 rounded-full border-[64px] border-white/8"/>
            <div aria-hidden="true" className="pointer-events-none absolute right-10 top-12 size-24 rounded-full bg-gold/15"/>
            <p className="eyebrow text-gold!">Sunday worship</p>
            <p className="mt-3 font-display text-5xl leading-none sm:text-6xl">10:00 <span className="text-2xl text-gold">AM</span></p>
            <p className="mt-4 text-sm font-semibold text-white/80">Eastern · Facebook</p>
          </div>
          <div className="flex flex-col items-start justify-center p-7 sm:p-11">
            <p className="eyebrow">Worship from anywhere</p>
            <h2 id="watch-heading" className="section-title mt-3 text-primary">Join us online.</h2>
            <p className="mt-4 leading-relaxed text-muted">Sunday worship is also available through the church's Facebook page. Connect with Lighthouse Refuge wherever you are.</p>
            <a href={church.facebook} target="_blank" rel="noopener noreferrer" className="action action-primary mt-7">Watch on Facebook ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-lavender">
      <div className="section-shell section-pad grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow">Connect with us</p>
          <h2 id="contact-heading" className="section-title mt-3 text-primary">We would love to hear from you.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">For general questions, prayer requests or information about church life, reach out directly. Please avoid sharing confidential details by ordinary email.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0 rounded-2xl bg-white p-6">
            <h3 className="font-display text-xl text-primary">Phone & email</h3>
            <a className="mt-4 block font-semibold underline underline-offset-3" href={phoneHref}>{church.phone}</a>
            <a className="mt-3 block break-words text-sm underline underline-offset-3" href={"mailto:" + church.email}>{church.email}</a>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <h3 className="font-display text-xl text-primary">Mailing address</h3>
            <p className="mt-4 text-sm leading-relaxed">{church.mailing}</p>
            <a className="mt-3 inline-block text-sm font-bold text-primary underline underline-offset-3" href={church.facebook} target="_blank" rel="noopener noreferrer">Connect on Facebook ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
