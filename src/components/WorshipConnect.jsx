const expectationIcons = [
  "heart",
  "book",
  "music",
  "users",
];

function WorshipIcon({ name }) {
  const paths = {
    heart: (
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67
               l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78
               l1.06 1.06L12 21.23l7.78-7.78
               1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
    ),
    book: (
      <>
        <path d="M12 7v14" />
        <path d="M3 4h5a4 4 0 0 1 4 4
                 4 4 0 0 1 4-4h5v14h-5
                 a4 4 0 0 0-4 3
                 4 4 0 0 0-4-3H3Z" />
      </>
    ),
    music: (
      <>
        <path d="M9 18V5l12-2v13" />
        <ellipse cx="6" cy="18" rx="3" ry="2" />
        <ellipse cx="18" cy="16" rx="3" ry="2" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6
                 a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87
                 M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10
                 a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
  };

  return (
    <svg
      className="h-5 w-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function WorshipConnect({ gathering }) {
  return (
    <div className="mt-6 space-y-4">

      {/* Primary CTA */}
      <a
        href="#visit"
        className="flex w-full items-center justify-center
                   gap-2 rounded-full bg-primary px-4 py-3
                   font-semibold text-white transition-colors
                   hover:bg-deep"
      >
        <WorshipIcon name="calendar" />
        Plan a visit
      </a>

      {/* Visitor Expectations */}
      <div className="rounded-lg border border-black/10
                      bg-white/60 p-4">

        <p className="text-xs font-bold uppercase
                      tracking-wider text-muted">
          What to expect
        </p>

        <ul className="mt-4 space-y-3">
          {gathering.expectations.map((item, index) => (
            <li
              key={item}
              className="flex items-center gap-3
                         text-sm text-ink"
            >
              <span className="text-muted">
                <WorshipIcon
                  name={expectationIcons[index]}
                />
              </span>

              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Church Location */}
      <div className="border-t border-black/10 pt-4">

        <p className="text-xs font-bold uppercase
                      tracking-widest text-muted">
          Worship with us in person
        </p>

        <div className="mt-3 flex items-start gap-3">
          <WorshipIcon name="location" />

          <div>
            <p className="font-semibold text-ink">
              {gathering.location.address}
            </p>

            <p className="text-sm text-muted">
              {gathering.location.city}
            </p>

            <a
              href={gathering.location.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm
                         font-semibold text-ink underline
                         underline-offset-4"
            >
              Get directions &rarr;
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}