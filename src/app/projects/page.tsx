import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects & Development",
  description:
    "Wilberger Energy project development pipeline for gas monetization and flare reduction infrastructure in Nigeria.",
};

const stages = [
  {
    stage: "Screening",
    title: "Opportunity identification",
    body: "Gas resource screening, site logistics, preliminary offtake logic, and early ESG considerations.",
  },
  {
    stage: "Concept",
    title: "Technical & commercial framing",
    body: "Modular configuration options, capital intensity ranges, partner map, and development case structuring.",
  },
  {
    stage: "Advancement",
    title: "Partnership & diligence",
    body: "Technology alignment, investor engagement, stakeholder coordination, and pathway to FEED-ready definition.",
  },
];

const pipeline = [
  {
    name: "Associated Gas Capture Concept",
    status: "Concept development",
    focus: "Flare reduction and near-field modular processing",
    note: "Location and partners to be disclosed as agreements mature",
  },
  {
    name: "Stranded Gas Monetization Study",
    status: "Screening",
    focus: "Gas-to-value pathway assessment for underconnected resources",
    note: "Illustrative pipeline entry — not a sanctioned project",
  },
  {
    name: "Industrial Offtake Corridor",
    status: "Early engagement",
    focus: "Matching processed energy products to industrial demand centers",
    note: "Subject to offtake and infrastructure partner confirmation",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects & Development"
        title="A disciplined pipeline from concept to infrastructure."
        description="Wilberger advances gas monetization opportunities through a clear stage-gate process—balancing speed with technical and commercial rigor."
        image={images.projects}
        imageAlt="Industrial project development site"
      />

      <section className="atmosphere">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Development model"
              title="How projects move forward."
              description="We prioritize opportunities where resource quality, modular fit, offtake potential, and partnership readiness can converge."
            />
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {stages.map((item, index) => (
              <Reveal key={item.stage} delay={index * 90}>
                <article className="border-t border-line pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-mid">
                    {item.stage}
                  </p>
                  <h3 className="font-display mt-3 text-xl font-semibold text-ink">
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

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Illustrative pipeline"
              title="Development themes currently in focus."
              description="Entries below describe directional themes for an emerging portfolio. Named assets, capacities, and counterparties will be published when commercially appropriate."
            />
          </Reveal>
          <div className="mt-12 space-y-0">
            {pipeline.map((item, index) => (
              <Reveal key={item.name} delay={index * 80}>
                <article className="grid gap-3 border-t border-line py-8 md:grid-cols-[1.2fr_0.8fr_1fr]">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm text-ink-soft">{item.focus}</p>
                  </div>
                  <p className="text-sm font-medium text-teal">{item.status}</p>
                  <p className="text-sm text-steel">{item.note}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={180}>
            <Link href="/investors" className="btn-outline mt-10 inline-flex">
              Partner on development
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
