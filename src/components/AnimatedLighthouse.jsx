import { useId, useState } from "react";

export default function AnimatedLighthouse() {
  const [paused, setPaused] = useState(false);
  const id = useId();

  return (
    <div
      className={`relative w-full overflow-hidden ${
        paused ? "lighthouse-paused" : ""
      }`}
    >
      <svg
        viewBox="0 0 400 420"
        className="mx-auto h-auto w-full max-w-xl"
        role="img"
        aria-label="A lighthouse shining golden light over a peaceful violet ocean"
      >
        <defs>
          <linearGradient id={`${id}-beam`}>
            <stop
              offset="0%"
              stopColor="#FFF4C0"
              stopOpacity="0.95"
            />
            <stop
              offset="100%"
              stopColor="#F2CA75"
              stopOpacity="0"
            />
          </linearGradient>

          <radialGradient id={`${id}-halo`}>
            <stop
              offset="0%"
              stopColor="#FFF6B7"
              stopOpacity="0.9"
            />
            <stop
              offset="100%"
              stopColor="#F2CA75"
              stopOpacity="0"
            />
          </radialGradient>

          <linearGradient id={`${id}-tower`}>
            <stop offset="0%" stopColor="#A18BBF" />
            <stop offset="60%" stopColor="#F8F1E6" />
            <stop offset="100%" stopColor="#C7B3DA" />
          </linearGradient>

          <linearGradient
            id={`${id}-ocean`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#7543A6" />
            <stop offset="100%" stopColor="#210D3D" />
          </linearGradient>
        </defs>

        {/* Night sky */}
        <g
          fill="#F2CA75"
          className="lighthouse-stars"
        >
          <circle cx="58" cy="51" r="1.5" />
          <circle cx="265" cy="44" r="2" />
          <circle cx="337" cy="92" r="1.5" />
          <circle cx="220" cy="75" r="1" />
          <circle cx="88" cy="135" r="1.3" />
        </g>

        {/* Golden halo */}
        <circle
          cx="147"
          cy="108"
          r="82"
          fill={`url(#${id}-halo)`}
          className="lighthouse-glow"
        />

        {/* Animated beacon */}
        <g className="lighthouse-beam">
          <path
            d="M147 98 L400 20 L400 210 L147 118 Z"
            fill={`url(#${id}-beam)`}
          />

          <path
            d="M147 105 L400 75 L400 140 L147 111 Z"
            fill={`url(#${id}-beam)`}
            opacity="0.8"
          />
        </g>

        {/* Ocean */}
        <path
          d="M0 325 Q90 313 180 325 T400 325 V420 H0 Z"
          fill={`url(#${id}-ocean)`}
        />

        {/* Rocky foundation */}
        <path
          d="M0 363 L44 326 L76 331 L105 305
             L166 308 L200 340 L237 355
             L280 420 H0 Z"
          fill="#190D2D"
        />

        <path
          d="M70 340 L115 321 L167 324
             L200 352 L143 348 L113 367 Z"
          fill="#3E2459"
        />

        {/* Lighthouse tower */}
        <path
          d="M109 320 L126 136 H168 L187 320 Z"
          fill={`url(#${id}-tower)`}
          stroke="#A18BBF"
        />

        {/* Architectural details */}
        <path
          d="M121 200 H174
             M116 249 H179
             M112 289 H184"
          stroke="#A18BBF"
          opacity="0.4"
        />

        {/* Illuminated entrance */}
        <path
          d="M138 320 V286 Q147 272 156 286 V320 Z"
          fill="#F2CA75"
        />

        {/* Tower windows */}
        <rect
          x="139"
          y="172"
          width="16"
          height="26"
          fill="#4E326D"
        />

        <rect
          x="135"
          y="226"
          width="24"
          height="26"
          fill="#4E326D"
        />

        {/* Lantern platform */}
        <rect
          x="115"
          y="126"
          width="64"
          height="10"
          rx="2"
          fill="#352044"
        />

        {/* Lantern housing */}
        <rect
          x="124"
          y="86"
          width="46"
          height="40"
          rx="2"
          fill="#F2CA75"
          stroke="#352044"
          strokeWidth="3"
        />

        {/* Animated lantern light */}
        <rect
          x="129"
          y="91"
          width="36"
          height="30"
          fill="#FFF4B5"
          className="lighthouse-glow"
        />

        <path
          d="M137 86 V126 M157 86 V126"
          stroke="#6B4B65"
          strokeWidth="2"
        />

        {/* Lighthouse roof */}
        <path
          d="M112 86 L147 58 L182 86 Z"
          fill="#352044"
          stroke="#F2CA75"
        />

        <path
          d="M147 58 V44"
          stroke="#F2CA75"
          strokeWidth="3"
        />

        <circle
          cx="147"
          cy="43"
          r="4"
          fill="#F2CA75"
        />

        {/* Gentle ocean movement */}
        <g
          className="lighthouse-waves"
          fill="none"
          strokeLinecap="round"
        >
          <path
            d="M230 342 q25 -7 50 0 t50 0 t70 0
               M250 370 q25 -7 50 0 t50 0 t70 0
               M285 398 q25 -7 50 0 t50 0"
            stroke="#D5B2E8"
            strokeWidth="2"
            opacity="0.45"
          />

          <path
            d="M260 350 h35
               M319 383 h55
               M326 319 h40"
            stroke="#F2CA75"
            strokeWidth="2"
            opacity="0.45"
          />
        </g>
      </svg>

      {/* Accessible animation control */}
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        className="absolute bottom-3 right-3 rounded-md
                   border border-gold/40 bg-deep/80
                   px-3 py-2 text-xs text-gold
                   transition-colors hover:bg-primary
                   motion-reduce:hidden"
      >
        {paused ? "Resume animation" : "Pause animation"}
      </button>
    </div>
  );
}