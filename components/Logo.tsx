/**
 * travelrights.ca logo — a paper plane over a rounded teal square.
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
        d="M52 12 L28 46 L23 35 L12 30 Z"
        fill="#ffffff"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M52 12 L23 35"
        fill="none"
        stroke="#0d4f5c"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="46" cy="46" r="4" fill="#e4572e" />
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
