/**
 * travelrights.ca logo — a compass pin (map pin with an 8-point compass
 * rose) on a rounded teal square. Chosen by Daniel Dec 8, 2026 to replace
 * the paper plane with a more general travel mark.
 * Used in the header and as app/icon.svg (same artwork, different file).
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="travelrights.ca logo"
    >
      <rect width="64" height="64" rx="14" fill="#0d4f5c" />
      <path
        d="M32 7 C20.5 7 12.5 15.5 12.5 26 C12.5 39.5 32 57 32 57 C32 57 51.5 39.5 51.5 26 C51.5 15.5 43.5 7 32 7 Z"
        fill="#f6ead3"
      />
      <circle cx="32" cy="26" r="13.5" fill="#0d4f5c" />
      <g transform="rotate(45 32 26)">
        <path
          d="M32 18.25 L33.9 24.1 L39.75 26 L33.9 27.9 L32 33.75 L30.1 27.9 L24.25 26 L30.1 24.1 Z"
          fill="#f6ead3"
        />
      </g>
      <path
        d="M32 13.5 L34.6 23.4 L44.5 26 L34.6 28.6 L32 38.5 L29.4 28.6 L19.5 26 L29.4 23.4 Z"
        fill="#f6ead3"
        stroke="#f6ead3"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="26" r="3" fill="#e4572e" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" />
      <span className="font-display text-[22px] font-bold leading-none tracking-tight text-deep">
        travel<span className="text-accent">rights</span>
        <span className="text-muted">.ca</span>
      </span>
    </span>
  );
}
