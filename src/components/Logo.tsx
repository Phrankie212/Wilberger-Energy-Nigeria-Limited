import Link from "next/link";

export function Logo({
  tone = "dark",
  compact = false,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  const color = tone === "light" ? "text-white" : "text-ink";

  return (
    <Link href="/" className={`group inline-flex items-center gap-3 ${color}`}>
      <span
        aria-hidden
        className="relative grid h-10 w-10 place-items-center border border-current/30"
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none">
          <path
            d="M8 28 L14 10 L20 22 L26 10 L32 28"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M11 28 H29"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="20" cy="30.5" r="1.6" fill="currentColor" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="font-display block text-[1.05rem] font-semibold tracking-[0.04em]">
          WILBERGER
        </span>
        {!compact && (
          <span className="block text-[0.68rem] font-medium uppercase tracking-[0.22em] opacity-75">
            Energy
          </span>
        )}
      </span>
    </Link>
  );
}
