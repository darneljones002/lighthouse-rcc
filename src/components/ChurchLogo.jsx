import logo from "../assets/lrcc-logo.webp";

export default function ChurchLogo({ footer = false }) {
  return (
    <span className={`inline-flex shrink-0 items-center ${footer ? "rounded-lg bg-white px-3 py-2.5" : ""}`}>
      <img src={logo} alt="Lighthouse Refuge Christian Church" width={632} height={179}
        className={footer ? "h-auto w-[200px] max-w-full object-contain" : "h-auto w-[165px] max-w-full object-contain sm:w-[205px]"} />
    </span>
  );
}
