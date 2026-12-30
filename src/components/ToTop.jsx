import { useEffect, useState } from "react";

export default function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <button type="button" aria-label="Back to top" tabIndex={show ? 0 : -1} aria-hidden={!show} onClick={() => {
    window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  }} className={`fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-primary text-xl text-white shadow-lg transition-[opacity,visibility] hover:bg-deep ${show ? "visible opacity-100" : "invisible opacity-0"}`}>↑</button>;
}
