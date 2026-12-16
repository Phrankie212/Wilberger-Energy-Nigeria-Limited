import Image from "next/image";
import Link from "next/link";

type LogoVariant = "mark" | "wordmark";

export function Logo({
  tone = "dark",
  compact = false,
  variant = "mark",
}: {
  tone?: "dark" | "light";
  compact?: boolean;
  variant?: LogoVariant;
}) {
  if (variant === "wordmark") {
    return (
      <Link
        href="/"
        className="inline-flex items-center"
        aria-label="Wilberger Energy home"
      >
        <Image
          src="/assets/wilberger-wordmark.png"
          alt="Wilberger Energy"
          width={compact ? 220 : 320}
          height={compact ? 72 : 104}
          className="h-auto w-[min(72vw,20rem)] md:w-[22rem]"
          priority
        />
      </Link>
    );
  }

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
