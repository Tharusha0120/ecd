import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import Stats from "@/components/sections/Stats";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "How Eco Design Consultancy works, from site and ecology study through design development, documentation, construction oversight and post-occupancy review.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our process"
        title="A six-stage process, held to the same order on every project."
        description="No shortcuts between site study and handover — every project moves through the same disciplined sequence."
        seed="process-header"
      />
      <ProcessTimeline />
      <Stats />
      <CTASection />
    </>
  );
}
