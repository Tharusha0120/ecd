import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import GradientPanel from "@/components/ui/GradientPanel";

export default function CTASection() {
  return (
    <section className="bg-[#EDEAE0] py-20 sm:py-24">
      <div className="mx-auto max-w-content px-6 sm:px-10 lg:px-16">
        <div className="relative overflow-hidden rounded-sm">
          <div className="absolute inset-0">
            <GradientPanel seed="cta-band" tone="green" className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal-deep/85 via-charcoal-deep/55 to-transparent" />
          </div>
          <div className="relative flex flex-col items-start gap-8 px-8 py-16 sm:px-14 sm:py-20 lg:flex-row lg:items-center lg:justify-between">
            <Reveal>
              <h2 className="max-w-lg text-balance font-heading text-3xl font-medium leading-tight text-white sm:text-4xl md:text-5xl">
                Let&rsquo;s Build Something <span className="text-primary-light">Exceptional.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Button href="/contact">Start a project</Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
