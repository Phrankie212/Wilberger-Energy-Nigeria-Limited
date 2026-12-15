import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative isolate min-h-[58vh] overflow-hidden bg-teal-deep text-white">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-teal-deep/95 via-teal-deep/70 to-teal-deep/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/75 via-transparent to-teal-deep/20" />

      <div className="relative mx-auto flex min-h-[58vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 md:px-8 md:pb-20">
        <p className="animate-rise font-display text-sm font-semibold tracking-[0.12em] text-white/90 md:text-base">
          Wilberger Energy
          <span className="mx-3 text-accent">/</span>
          <span className="text-accent">{eyebrow}</span>
        </p>
        <h1 className="animate-rise-delay-1 font-display mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="animate-rise-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
