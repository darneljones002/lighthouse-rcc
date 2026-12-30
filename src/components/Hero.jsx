import AnimatedLighthouse from "./AnimatedLighthouse";
import churchPhoto from "../assets/church-exterior.webp";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="overflow-hidden bg-paper">
      <div className="section-shell grid items-center gap-9 py-12 md:grid-cols-[1.02fr_1fr] md:gap-8 md:py-16 lg:gap-12 lg:py-20">
        <div className="animate-rise motion-reduce:animate-none">
          <p className="eyebrow text-primary">Lighthouse Refuge Christian Church · Monroe, GA</p>
          <h1 id="hero-heading" className="hero-title mt-6 text-ink">
            <span className="block">A Place of Light.</span>
            <span className="mt-1 block text-primary">A Refuge of Hope.</span>
            <span className="mt-1 block">A Family in Christ.</span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-base leading-relaxed text-muted sm:text-lg">No matter where you are in your journey, there is a place for you here. Come as you are, find encouragement, grow in faith and experience the love of Jesus Christ.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#visit" className="action action-primary">Plan your first visit <span aria-hidden="true">↗</span></a>
            <a href="#watch" className="action action-outline">Watch online <span aria-hidden="true">↗</span></a>
          </div>
          <p className="mt-7 flex items-center gap-2.5 font-medium text-primary"><span aria-hidden="true" className="size-2 rounded-full bg-gold-dark"/> Our doors are open. You are welcome here.</p>
        </div>
        <div className="hero-media relative isolate">
          <div aria-hidden="true" className="absolute -right-5 top-5 h-[84%] w-[88%] rounded-t-[8rem] rounded-b-3xl bg-lavender md:right-0" />
          <figure className="absolute left-0 top-0 h-[85%] w-[59%] overflow-hidden rounded-[1.5rem] bg-sand shadow-xl">
            <img src={churchPhoto} alt="Lighthouse Refuge Christian Church exterior in Monroe, Georgia" width={360} height={640} fetchPriority="high"
              className="h-full w-full animate-settle object-cover object-[center_30%] motion-reduce:animate-none" />
          </figure>
          <div className="absolute bottom-0 right-0 w-[62%] overflow-hidden rounded-[1.5rem] border-4 border-white bg-deep shadow-2xl">
            <div className="hero-gradient">
              <AnimatedLighthouse />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
