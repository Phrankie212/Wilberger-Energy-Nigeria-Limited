import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { company, images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Wilberger Energy Nigeria Limited for partnerships, investment inquiries, and project collaboration.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s discuss gas monetization opportunities."
        description="Reach Wilberger Energy for strategic partnerships, investment conversations, technology collaboration, or general inquiries."
        image={images.contact}
        imageAlt="Modern office environment"
      />

      <section className="atmosphere">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[0.85fr_1.15fr] md:px-8 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Direct channels"
              title="We welcome serious partnership dialogue."
            />
            <dl className="mt-10 space-y-6 text-sm md:text-base">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-mid">
                  Email
                </dt>
                <dd className="mt-2 text-ink">
                  <a href={`mailto:${company.email}`} className="hover:underline">
                    {company.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-mid">
                  Phone
                </dt>
                <dd className="mt-2 text-ink-soft">
                  {company.phone}
                  <span className="mt-1 block text-sm text-steel">
                    Placeholder — replace with confirmed company line
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-mid">
                  Location
                </dt>
                <dd className="mt-2 text-ink">
                  {company.address}
                  <span className="mt-1 block text-sm text-steel">
                    {company.addressNote}
                  </span>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
