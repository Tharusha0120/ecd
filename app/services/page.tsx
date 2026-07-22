import type { Metadata } from "next";
import {
  Check,
  Building2,
  Armchair,
  TreePine,
  Map,
  Box,
  HardHat,
  ClipboardList,
  Leaf,
  type LucideIcon,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import CTASection from "@/components/sections/CTASection";
import { SERVICES } from "@/lib/data";

const ICONS: Record<string, LucideIcon> = {
  Building2,
  Armchair,
  TreePine,
  Map,
  Box,
  HardHat,
  ClipboardList,
  Leaf,
};

export const metadata: Metadata = {
  title: "Services",
  description:
    "Architecture, interior design, landscape design, urban planning, 3D visualization, construction consultancy, project management and sustainable design — services offered by Eco Design Consultancy.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Eight disciplines, one design table."
        description="We keep architecture, landscape and sustainability consulting under one roof so trade-offs get resolved in the drawing, not on site."
        seed="services-header"
      />

      <section className="bg-paper py-24 sm:py-32">
        <div className="mx-auto max-w-content px-6 sm:px-10 lg:px-16">
          <div className="space-y-px overflow-hidden rounded-sm bg-line">
            {SERVICES.map((service, i) => {
              const Icon = ICONS[service.icon] ?? Building2;
              return (
                <Reveal key={service.id} delay={i * 0.04}>
                  <div className="grid grid-cols-1 gap-6 bg-paper p-8 sm:p-10 lg:grid-cols-[80px_1fr_1fr] lg:gap-10">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-white">
                      <Icon className="h-6 w-6 text-primary-dark" strokeWidth={1.4} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="eyebrow mb-1 text-primary-dark">{service.index}</p>
                      <h2 className="font-heading text-2xl font-medium text-charcoal sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-4 max-w-md text-base leading-relaxed text-charcoal-soft">
                        {service.description}
                      </p>
                    </div>
                    <ul className="flex flex-col gap-3 lg:justify-center">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-center gap-3 text-sm text-charcoal">
                          <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
