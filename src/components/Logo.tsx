import Image from "next/image";
import Link from "next/link";

export function Logo({
  tone = "dark",
  compact = false,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className="inline-flex items-center"
      aria-label="Wilberger Energy home"
    >
      <Image
        src="/assets/wilberger-logo.png"
        alt="Wilberger Energy"
        width={compact ? 150 : 180}
        height={compact ? 34 : 40}
        className={`h-8 w-auto md:h-10 ${
          tone === "light" ? "brightness-110" : ""
        }`}
        priority
      />
    </Link>
  );
}
