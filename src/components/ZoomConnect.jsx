import { useState } from "react";
import { zoom } from "../data";

export default function ZoomConnect() {
  const [copyStatus, setCopyStatus] = useState("");

  const copyToClipboard = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied!`);
    } catch {
      setCopyStatus("Please copy the information manually.");
    }
  };

  return (
    <div className="mt-6 space-y-4">

      {/* Join Zoom Button */}
      <a
        href={zoom.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center
                   gap-2 rounded-full bg-primary px-4 py-3
                   font-semibold text-white transition-colors
                   hover:bg-deep"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="5" width="15" height="14" rx="2" />
          <path d="m17 10 5-3v10l-5-3" />
        </svg>

        Join on Zoom
      </a>

      {/* Meeting Credentials */}
      <div className="space-y-3 rounded-lg border
                      border-black/10 bg-white/60 p-4">

        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase
                          tracking-wider text-muted">
              Meeting ID
            </p>

            <p className="mt-1 font-semibold text-ink">
              {zoom.meetingId}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              copyToClipboard(zoom.meetingId, "Meeting ID")
            }
            className="rounded-full border border-black/10
                       px-3 py-2 text-xs font-semibold
                       transition-colors hover:bg-cream"
            aria-label="Copy Zoom meeting ID"
          >
            Copy
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase
                          tracking-wider text-muted">
              Zoom Passcode
            </p>

            <p className="mt-1 font-semibold text-ink">
              {zoom.passcode}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              copyToClipboard(zoom.passcode, "Passcode")
            }
            className="rounded-full border border-black/10
                       px-3 py-2 text-xs font-semibold
                       transition-colors hover:bg-cream"
            aria-label="Copy Zoom passcode"
          >
            Copy
          </button>
        </div>

        <p
          role="status"
          aria-live="polite"
          className="min-h-4 text-xs text-muted"
        >
          {copyStatus}
        </p>
      </div>

      {/* Telephone Participation */}
      <div className="border-t border-black/10 pt-4">
        <p className="text-xs font-bold uppercase
                      tracking-widest text-muted">
          Prefer to call in?
        </p>

        <a
          href={zoom.phoneHref}
          className="mt-2 flex items-center gap-2
                     font-semibold text-ink
                     hover:underline"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2
                     19.79 19.79 0 0 1-8.63-3.07
                     19.5 19.5 0 0 1-6-6
                     19.79 19.79 0 0 1-3.07-8.67
                     A2 2 0 0 1 4.11 2h3
                     a2 2 0 0 1 2 1.72
                     12.84 12.84 0 0 0 .7 2.81
                     2 2 0 0 1-.45 2.11L8.09 9.91
                     a16 16 0 0 0 6 6l1.27-1.27
                     a2 2 0 0 1 2.11-.45
                     12.84 12.84 0 0 0 2.81.7
                     A2 2 0 0 1 22 16.92z" />
          </svg>

          {zoom.phone}
        </a>

        <p className="mt-1 text-sm text-muted">
          No passcode required when joining by phone.
        </p>
      </div>

    </div>
  );
}