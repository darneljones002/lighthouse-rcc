import { useEffect, useRef, useState } from "react";

export default function Reveal({ children }) {
  const ref = useRef(null);
  const [waiting, setWaiting] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Leave content visible if it is already in view, including deep links.
    if (node.getBoundingClientRect().top < window.innerHeight - 24) return;
    setWaiting(true);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setWaiting(false); observer.disconnect(); }
    }, { rootMargin: "0px 0px -18px 0px", threshold: 0 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} data-reveal={waiting ? "waiting" : "shown"} onFocusCapture={() => setWaiting(false)} className="reveal-wrap">{children}</div>;
}
