import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import GradientPanel from "@/components/ui/GradientPanel";

export default function AboutPreview() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-content grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16">
        <Reveal>
          <p className="eyebrow mb-4 text-primary-dark">About us</p>
          <h2 className="font-heading text-3xl font-medium leading-tight text-charcoal sm:text-4xl md:text-5xl text-balance">
            Design with purpose. Built for a better future.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-charcoal-soft sm:text-lg">
            Eco Design Consultancy (Pvt) Ltd is a multidisciplinary
            architecture firm committed to creating spaces that enhance
            lives while respecting nature.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-charcoal-soft">
            <li className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              GREENSL &amp; LEED accredited practice
            </li>
            <li className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              In-house architecture, landscape and interiors teams
            </li>
            <li className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              120+ completed projects across Sri Lanka
            </li>
          </ul>
          <div className="mt-10">
            <Button href="/about" variant="secondary">
              Learn more
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative aspect-[4/5] w-full max-w-lg overflow-hidden rounded-sm lg:ml-auto">
             <Image
    src="/images/about.png"
    alt="Interior of a sustainable building designed by Eco Design Consultancy"
    fill
    className="object-cover"
  />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
