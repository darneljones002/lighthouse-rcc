export const primary =
    "inline-flex min-h-12 items-center justify-center rounded-md bg-gold px-6 py-3 font-semibold text-deep hover:bg-[#f4d49f]";
export const secondary =
    "inline-flex min-h-12 items-center justify-center rounded-md border border-current px-6 py-3 font-semibold hover:underline";
export function Heading({ eyebrow, title, children }) {
    return (
        <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-muted">
                {eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">{title}</h2>
            {children && (
                <p className="mt-4 text-lg leading-relaxed text-muted">
                    {children}
                </p>
            )}
        </div>
    );
}
export function Mark() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="h-12 w-12 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
        >
            <path d="M17 39h14L28 17h-8zM18 17h12v-6H18zM15 11l9-6 9 6M24 21v9M8 17l6-2M34 15l6 2M7 43h34" />
        </svg>
    );
}
