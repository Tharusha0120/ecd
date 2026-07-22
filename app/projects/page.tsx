import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ProjectsGrid from "@/components/sections/ProjectsGrid";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A selection of residential, hospitality, commercial, institutional and cultural projects completed by Eco Design Consultancy across Sri Lanka.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="120+ buildings, six categories, one continuous approach."
        description="Filter by category to see how the same design principles carry across scale and use."
        seed="projects-header"
      />
      <ProjectsGrid />
      <CTASection />
    </>
  );
}
