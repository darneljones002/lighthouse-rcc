import ChurchLogo from "./ChurchLogo";
import { church, refuge } from "../data";

const phoneHref = `tel:+1${church.phone.replace(/\D/g,"").replace(/^1(?=\d{10}$)/,"")}`;
export default function ChurchFooter() {
  return (
    <footer className="bg-deep text-white">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.1fr_.7fr_.7fr_1fr] lg:py-16">
        <div>
          <a href="#home" aria-label="Lighthouse Refuge Christian Church home"><ChurchLogo footer /></a>
          <p className="mt-5 max-w-xs font-display text-xl leading-relaxed text-gold">{refuge.tagline}</p>
          <a href={church.facebook} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-medium text-white underline underline-offset-4">Facebook ↗</a>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-gold">Explore</h2>
          <nav aria-label="Footer about" className="mt-5 grid gap-3 text-sm">
            {([["Our mission","#mission"],["Our story","#history"],["Our pastor","#leadership"],["REFUGE","#refuge"]]).map(([label,href]) => <a key={href} href={href} className="hover:underline">{label}</a>)}
          </nav>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-gold">Connect</h2>
          <nav aria-label="Footer connect" className="mt-5 grid gap-3 text-sm">
            {([["Plan a visit","#visit"],["Ministries","#ministries"],["Weekly gatherings","#gatherings"],["Coming up","#events"],["Watch online","#watch"]]).map(([label,href]) => <a key={href} href={href} className="hover:underline">{label}</a>)}
          </nav>
        </div>
        <div className="min-w-0">
          <h2 className="text-xs font-bold uppercase tracking-wider text-gold">Get in touch</h2>
          <p className="mt-5 text-sm leading-relaxed text-white/85">{church.address}</p>
          <a className="mt-3 block text-sm underline" href={phoneHref}>{church.phone}</a>
          <a className="mt-3 block break-words text-sm underline" href={`mailto:${church.email}`}>{church.email}</a>
          <a className="mt-5 inline-flex min-h-11 items-center rounded-full bg-gold px-5 text-sm font-bold text-deep hover:bg-gold-light" href="#contact">Contact us ↗</a>
        </div>
      </div>
      <div className="border-t border-gold/20">
        <div className="section-shell flex flex-wrap items-center justify-between gap-4 py-5 text-xs text-white/75"><p>© {new Date().getFullYear()} {church.name}</p><a href="#home" className="underline">Back to home</a></div>
      </div>
    </footer>
  );
}
