import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import GradientPanel from "@/components/ui/GradientPanel";
import { PROJECTS } from "@/lib/data";

export default function FeaturedProjects() {
  const featured = PROJECTS.slice(0, 4);

  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Featured projects" title="A practice measured in finished buildings." />
          <Link
            href="/projects"
            className="group hidden shrink-0 items-center gap-2 text-sm font-medium text-charcoal sm:inline-flex"
          >
            View all projects
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.06}>
              <Link href={`/projects#${project.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                  <div className="absolute inset-0 transition-transform duration-700 ease-studio group-hover:scale-105">
  <Image src={project.image} alt={project.title} fill className="object-cover" />
</div>
                  <ArrowUpRight
                    className="absolute right-4 top-4 h-5 w-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-heading text-lg font-medium text-charcoal">{project.title}</h3>
                  <div className="mt-1.5 flex items-center justify-between">
                    <p className="flex items-center gap-1 text-xs text-charcoal-soft">
                      <MapPin className="h-3.5 w-3.5 text-primary-dark" aria-hidden="true" />
                      {project.location}
                    </p>
                    <p className="text-xs text-charcoal-soft">{project.year}</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 sm:hidden">
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-charcoal">
            View all projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
