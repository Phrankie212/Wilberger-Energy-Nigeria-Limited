import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { company, focusAreas, images, solutions } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[100svh] overflow-hidden bg-navy-deep text-white">
        <div className="absolute inset-0">
          <Image
            src={images.hero}
            alt="Gas processing equipment at a Wilberger Energy facility"
            fill
            priority
            sizes="100vw"
            className="hero-kenburns object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/80 to-navy-deep/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-black/20" />
        </div>

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-20">
          {/* Brand wordmark only — headline is separate copy below */}
          <div className="animate-fade">
            <Image
              src={images.wordmark}
              alt="Wilberger Energy"
              width={644}
              height={210}
              priority
              className="h-auto w-[min(88vw,26rem)] md:w-[32rem] lg:w-[36rem]"
            />
          </div>

          <h1 className="animate-rise font-display mt-8 max-w-3xl text-2xl font-semibold leading-[1.15] tracking-tight text-text-light md:text-3xl lg:text-[2.35rem]">
            {company.tagline}
          </h1>
          <p className="animate-rise-delay-1 mt-5 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            {company.supporting}
          </p>
          <div className="animate-rise-delay-2 mt-9 flex flex-wrap gap-3">
            <Link href="/solutions" className="btn-primary">
              Explore our solutions
            </Link>
            <Link href="/contact" className="btn-ghost">
              Speak with us
            </Link>
          </div>
        </div>
      </section>

      <section className="atmosphere border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.05fr] md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Who we are"
              title="An internationally oriented gas monetization company."
              description="Wilberger Energy Nigeria Limited builds the infrastructure bridge between stranded and associated gas resources and the markets that need cleaner, more reliable energy products."
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="relative aspect-[4/3] min-h-[360px] overflow-hidden md:min-h-[420px]">
              <Image
                src={images.gasPlant}
                alt="Gas processing facility"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Focus"
              title="Where Wilberger creates value."
              description="Our work concentrates on practical infrastructure that turns underutilized gas into commercial energy—responsibly and at scale."
            />
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {focusAreas.map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <article className="border-t border-line pt-6">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Our solutions"
              title="Infrastructure designed for monetization."
              description="From modular processing to flare reduction pathways, Wilberger develops solutions that convert gas potential into durable economic and environmental outcomes."
            />
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {solutions.slice(0, 4).map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <article className="border-t border-white/20 pt-5">
                  <h3 className="font-display text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75 md:text-base">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <Link href="/solutions" className="btn-ghost mt-12 inline-flex">
              View all solutions
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="atmosphere">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={images.industrial}
                alt="Energy plant at dusk"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Investors & partners"
              title="Built for strategic collaboration."
              description="Wilberger welcomes aligned capital partners, technology providers, offtakers, and operators who share a long-term view of Nigeria’s gas monetization opportunity."
            />
            <Link href="/investors" className="btn-outline mt-8 inline-flex">
              Explore partnerships
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
