import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Investors & Strategic Partnerships",
  description:
    "Partner with Wilberger Energy on gas monetization infrastructure, technology deployment, and strategic capital.",
};

const partnerTypes = [
  {
    title: "Strategic capital",
    body: "Investors seeking exposure to Nigerian gas infrastructure with modular deployment logic and clear monetization theses.",
  },
  {
    title: "Technology partners",
    body: "Providers of modular processing, gas-to-liquids, and associated capture systems ready for field-fit collaboration.",
  },
  {
    title: "Offtake & industrial users",
    body: "Buyers of fuels, feedstocks, or energy products who can anchor project economics with credible demand.",
  },
  {
    title: "Development & EPC allies",
    body: "Firms that can support engineering, construction, and operational readiness for phased infrastructure delivery.",
  },
];

export default function InvestorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Investors & Strategic Partnerships"
        title="Collaborate on Nigeria’s gas value opportunity."
        description="Wilberger invites aligned partners to co-develop infrastructure that transforms underutilized natural gas into bankable energy products."
        image={images.investors}
        imageAlt="Corporate skyline representing strategic partnerships"
      />

      <section className="atmosphere">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Why partner"
              title="A focused thesis with international standards of presentation."
              description="We concentrate on a clear infrastructure mandate—gas monetization, modular processing, and flare reduction—so partners can engage against a coherent development narrative rather than a diffuse energy portfolio."
            />
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {partnerTypes.map((item, index) => (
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

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Engagement"
              title="Start a confidential conversation."
              description="Share your strategic interest—capital, technology, offtake, or delivery capability—and we will respond with the appropriate next step. Formal investment materials will be provided under suitable confidentiality arrangements."
            />
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Contact partnerships
              </Link>
              <Link href="/projects" className="btn-outline">
                Review development focus
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
