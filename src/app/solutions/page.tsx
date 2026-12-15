import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { images, solutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Solutions",
  description:
    "Modular gas processing, gas-to-value pathways, flare reduction infrastructure, and energy project development.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Solutions"
        title="Gas monetization solutions built for Nigerian realities."
        description="Wilberger develops infrastructure concepts that convert stranded and associated gas into valuable energy products—while reducing flaring and supporting industrial growth."
        image={images.solutions}
        imageAlt="Power lines and energy infrastructure"
      />

      <section className="atmosphere">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Capabilities"
              title="Four integrated solution pillars."
              description="Each pillar can stand alone or combine into a full project development package—from concept through partner structuring."
            />
          </Reveal>

          <div className="mt-14 space-y-0">
            {solutions.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <article className="grid gap-4 border-t border-line py-10 md:grid-cols-[180px_1fr] md:gap-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-mid">
                    Pillar 0{index + 1}
                  </p>
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                      {item.title}
                    </h2>
                    <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
                      {item.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Outcomes"
              title="Designed to deliver commercial and environmental returns."
            />
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                "Faster deployment versus conventional large-scale builds",
                "Improved utilization of associated and stranded gas",
                "Clearer pathways for offtake, partnership, and financing",
              ].map((point) => (
                <li
                  key={point}
                  className="border-l-2 border-accent pl-4 text-ink-soft"
                >
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn-outline mt-12 inline-flex">
              Discuss a solution pathway
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
