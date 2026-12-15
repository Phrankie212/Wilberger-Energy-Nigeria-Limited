import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sustainability & ESG",
  description:
    "Wilberger Energy’s commitment to flare reduction, responsible development, and ESG-aligned gas infrastructure.",
};

const pillars = [
  {
    title: "Environmental",
    body: "Prioritize projects that reduce routine flaring, improve gas utilization, and lower the emissions intensity of energy supply to industry.",
  },
  {
    title: "Social",
    body: "Support industrial growth and skilled employment pathways while engaging stakeholders around safe, responsible infrastructure development.",
  },
  {
    title: "Governance",
    body: "Pursue transparent partnering, clear decision frameworks, and international-standard project controls as the portfolio matures.",
  },
];

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Sustainability & ESG"
        title="Energy infrastructure with a measurable responsibility mandate."
        description="Wilberger embeds environmental performance, social value, and governance discipline into how opportunities are screened, structured, and advanced."
        image={images.sustainability}
        imageAlt="Renewable and conventional energy landscape"
      />

      <section className="atmosphere">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Commitment"
              title="Monetization that also reduces waste."
              description="Natural gas monetization and flare reduction are not separate agendas for Wilberger—they are the same infrastructure challenge. Capturing gas that would otherwise be flared creates both commercial products and environmental progress."
            />
          </Reveal>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {pillars.map((item, index) => (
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
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Ambition"
              title="Toward transparent ESG reporting."
              description="As projects move from concept into execution, Wilberger intends to publish clear performance indicators covering flare reduction potential, safety, local participation, and governance milestones. Detailed baselines and targets will be set per project."
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
