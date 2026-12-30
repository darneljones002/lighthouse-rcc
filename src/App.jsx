import Navbar from "./components/Navbar";
import Marquee from "./components/Marquee";
import Hero from "./components/Hero";
import { Mission, Watch, Visit, Contact } from "./components/Sections";
import Refuge from "./components/Refuge";
import ChurchHistory from "./components/ChurchHistory";
import PastoralLeadership from "./components/PastoralLeadership";
import Gatherings from "./components/Gatherings";
import Ministries from "./components/Ministries";
import ChurchFooter from "./components/ChurchFooter";
import Reveal from "./components/Reveal";
import Events from "./components/Events";
import ToTop from "./components/ToTop";

export default function App() {
  return (
    <>
      <Marquee />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Visit />
        <Reveal><Mission /></Reveal>
        <Reveal><Refuge /></Reveal>
        <Reveal><Watch /></Reveal>
        <Reveal><Events /></Reveal>
        <Reveal><Gatherings /></Reveal>
        <Reveal><Ministries /></Reveal>
        <Reveal><ChurchHistory /></Reveal>
        <Reveal><PastoralLeadership /></Reveal>
        <Reveal><Contact /></Reveal>
      </main>
      <ChurchFooter />
      <ToTop />
    </>
  );
}
