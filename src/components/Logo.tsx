import Image from "next/image";
import Link from "next/link";

export function Logo({
  tone = "dark",
  compact = false,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  const src =
    tone === "light"
      ? "/assets/wilberger-logo-light.png"
      : "/assets/wilberger-logo.png";

  return (
    <Link
      href="/"
      className="inline-flex items-center"
      aria-label="Wilberger Energy home"
    >
      <Image
        src={src}
        alt="Wilberger Energy"
        width={compact ? 150 : 180}
        height={compact ? 34 : 40}
        className="h-8 w-auto md:h-10"
        priority
      />
    </Link>
  );
}
