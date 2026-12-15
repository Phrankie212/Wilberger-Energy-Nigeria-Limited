import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { company, images } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Wilberger Energy Nigeria Limited’s mission, positioning, and approach to natural gas monetization.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Building the next generation of Nigerian gas infrastructure."
        description={`${company.legalName} is an emerging energy infrastructure company focused on natural gas monetization, modular processing, flare reduction, and sustainable industrial energy development.`}
        image={images.about}
        imageAlt="Energy infrastructure landscape"
      />

      <section className="atmosphere">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Mission"
              title="Transform underutilized gas into lasting value."
              description="We exist to unlock commercial and societal value from Nigeria’s natural gas endowment—through disciplined project development, modular technology pathways, and partnerships that meet international standards."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="space-y-6 text-ink-soft leading-relaxed">
              <p>
                Nigeria holds substantial natural gas resources, yet a meaningful
                share remains stranded, flared, or insufficiently connected to
                productive offtake. Wilberger was established to address that
                gap with infrastructure that is practical, scalable, and
                investment-ready.
              </p>
              <p>
                Our approach combines international orientation with deep local
                focus: structuring projects that can attract strategic capital,
                deploy proven modular concepts, and deliver measurable flare
                reduction and energy access outcomes.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="Disciplined development. Clear commercial logic."
            />
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Resource & site intelligence",
                body: "Assess gas availability, composition, logistics, and offtake pathways before capital is committed.",
              },
              {
                title: "Modular project design",
                body: "Match plant scale and configuration to field reality—enabling phased growth instead of oversized commitments.",
              },
              {
                title: "Partner-led execution",
                body: "Align technology, EPC, financing, and offtake partners around a shared development roadmap.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <article className="border-t border-line pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-mid">
                    0{index + 1}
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

      <section className="bg-teal-deep text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Positioning"
              title="Modern. Technical. Investor-minded."
              description="Wilberger draws inspiration from leading international energy and gas-to-value companies while maintaining a distinct brand identity rooted in Nigeria’s energy transition opportunity."
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="relative aspect-[5/4] overflow-hidden">
              <Image
                src={images.industrial}
                alt="Industrial engineering environment"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
