import {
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
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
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

export default function ServicesGrid() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-10 lg:px-16">
        <SectionHeading eyebrow="Our services" title="Eight disciplines, one design table." align="center" />

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-4 lg:grid-cols-8">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Building2;
            return (
              <Reveal key={service.id} delay={i * 0.04} y={14}>
                <div className="group flex flex-col items-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-primary group-hover:bg-primary-tint">
                    <Icon className="h-6 w-6 text-primary-dark" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-sm font-medium leading-snug text-charcoal">{service.title}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
