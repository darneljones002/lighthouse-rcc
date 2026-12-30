import { useEffect, useRef } from "react";
import { church, gatherings, sitePreferences } from "../data";

export default function WelcomeDialog() {
  const ref = useRef(null);
  const launcher = useRef(null);
  const sunday = gatherings.find(g => g.inPerson);
  function open() {
    if (!ref.current?.open) ref.current?.showModal();
    try { sessionStorage.setItem("lrcc-welcome-seen", "1"); } catch { /* optional storage */ }
  }
  useEffect(() => {
    if (!sitePreferences.autoOpenWelcome || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try { if (sessionStorage.getItem("lrcc-welcome-seen")) return; } catch { return; }
    // Optional timed announcement; cancel rather than interrupt an engaged visitor.
    const cancel = () => clearTimeout(timer);
    const timer = setTimeout(() => {
      if (window.scrollY < 150 && document.activeElement === document.body) open();
    }, sitePreferences.welcomeDelayMs);
    window.addEventListener("pointerdown", cancel, {once:true});
    window.addEventListener("keydown", cancel, {once:true});
    window.addEventListener("scroll", cancel, {once:true, passive:true});
    return () => { clearTimeout(timer); window.removeEventListener("pointerdown",cancel); window.removeEventListener("keydown",cancel); window.removeEventListener("scroll",cancel); };
  }, []);
  return (
    <>
      <button ref={launcher} type="button" onClick={open} className="action action-outline-light">What to expect</button>
      <dialog ref={ref} className="welcome-dialog bg-white text-ink" aria-labelledby="welcome-title" onClose={() => launcher.current?.focus({preventScroll:true})} onClick={e => { if (e.target === ref.current) ref.current.close(); }}>
        <div className="p-6 sm:p-9">
          <div className="flex items-start justify-between gap-3">
            <p className="eyebrow text-primary">Your first Sunday</p>
            <button type="button" aria-label="Close welcome guide" autoFocus onClick={() => ref.current?.close()} className="grid size-10 shrink-0 place-items-center rounded-full border border-primary/15 text-xl text-primary">×</button>
          </div>
          <h2 id="welcome-title" className="section-title mt-3 text-primary">There is a place for you here.</h2>
          <p className="mt-5 text-muted">Join us Sunday at {sunday.time} for worship in Monroe, Georgia.</p>
          <ul className="mt-5 space-y-3">
            {sunday.expectations.map(item => <li key={item} className="flex items-start gap-2.5 text-sm font-medium"><span className="mt-1.5 size-2 shrink-0 rounded-full bg-gold-dark" aria-hidden="true"/>{item}</li>)}
          </ul>
          <p className="mt-6 text-sm text-muted">{church.address}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={church.directions} target="_blank" rel="noopener noreferrer" className="action action-primary">Get directions ↗</a>
            <a href="#contact" onClick={() => ref.current?.close()} className="action action-outline">Contact us</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
