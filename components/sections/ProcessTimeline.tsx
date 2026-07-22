import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { PROCESS_STEPS } from "@/lib/data";

export default function ProcessTimeline() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-10 lg:px-16">
        <SectionHeading
          eyebrow="How we work"
          title="A six-stage process, held to the same order on every project."
          align="left"
        />

        <div className="relative mt-16">
          <div
            className="absolute left-0 top-0 hidden h-px w-full bg-line lg:block"
            style={{ top: "1.35rem" }}
            aria-hidden="true"
          />
          <ol className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.index} delay={i * 0.06}>
                <li className="relative pl-0">
                  <div className="flex items-center gap-4 lg:block">
                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary bg-paper font-heading text-sm text-primary-dark lg:mb-6">
                      {step.index}
                    </span>
                    <h3 className="font-heading text-lg font-medium text-charcoal sm:text-xl lg:mt-0">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-soft lg:pl-0">
                    {step.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
