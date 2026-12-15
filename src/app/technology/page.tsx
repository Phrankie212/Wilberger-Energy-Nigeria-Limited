import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Technology & Innovation",
  description:
    "Wilberger’s approach to modular gas processing technology, innovation partnerships, and practical deployment.",
};

const techPoints = [
  {
    title: "Modular architectures",
    body: "Prefabricated and skid-based processing concepts that shorten construction schedules and allow capacity to scale with resource and market demand.",
  },
  {
    title: "Gas-to-value pathways",
    body: "Evaluation of conversion routes—including liquids, power, and industrial feedstocks—based on gas composition, logistics, and offtake economics.",
  },
  {
    title: "Flare capture integration",
    body: "Engineering approaches that prioritize capture of associated gas streams previously lost to routine flaring.",
  },
  {
    title: "Digital project discipline",
    body: "Structured screening, technical due diligence, and stage-gate development to keep innovation commercially grounded.",
  },
];

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology & Innovation"
        title="Practical innovation for gas monetization."
        description="Wilberger advances technology choices that are deployable, partnerable, and suited to Nigeria’s field and infrastructure conditions—not novelty for its own sake."
        image={images.technology}
        imageAlt="Engineers reviewing industrial technology"
      />

      <section className="atmosphere">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Philosophy"
              title="Technology as an enabler of bankable projects."
              description="We evaluate technologies through the lens of operability, feedstock fit, capital intensity, and environmental performance—then assemble the right partners to deliver."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="relative min-h-[340px] overflow-hidden">
              <Image
                src={images.pipeline}
                alt="Industrial pipeline infrastructure"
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
              eyebrow="Innovation focus"
              title="Where we concentrate technical effort."
            />
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {techPoints.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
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
    </>
  );
}
