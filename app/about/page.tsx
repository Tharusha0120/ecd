import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Stats from "@/components/sections/Stats";
import CTASection from "@/components/sections/CTASection";
import { VALUES } from "@/lib/data";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "Eco Design Consultancy is an eighteen-year-old architecture, landscape and interiors practice based in Colombo, Sri Lanka.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A practice built on reading sites, not repeating designs."
        description="Eighteen years, three disciplines, one continuous conversation between architecture, landscape and interiors."
        seed="about-header"
      />

      <section className="bg-paper py-24 sm:py-32">
        <div className="mx-auto grid max-w-content grid-cols-1 gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16">
          <Reveal>
            <p className="eyebrow mb-4 text-primary-dark">Our story</p>
            <h2 className="font-heading text-3xl font-medium leading-tight text-charcoal sm:text-4xl text-balance">
              Founded in 2007 on a simple premise: the site already knows
              the answer.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-base leading-relaxed text-charcoal-soft">
              <p>
                Eco Design Consultancy (Pvt) Ltd began as a two-person
                studio working out of a converted warehouse in Colombo,
                with a brief to design a single low-energy family house.
                That house — oriented for cross-ventilation and built
                almost entirely from reclaimed timber — set the terms for
                every project since.
              </p>
              <p>
                Today the studio brings together architects, landscape
                designers and sustainability engineers who work from the
                same table, on the same drawings, from the first site
                visit through to the final punch list. We remain
                deliberately mid-sized, so every project still has a
                principal&rsquo;s direct attention.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-content px-6 sm:px-10 lg:px-16">
          <SectionHeading
            eyebrow="What guides us"
            title="Four commitments that don&rsquo;t change project to project."
          />
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-sm bg-line sm:grid-cols-2">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.06}>
                <div className="h-full bg-white p-8 sm:p-10">
                  <h3 className="font-heading text-xl font-medium text-charcoal">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Stats />

      

      <CTASection />
    </>
  );
}
