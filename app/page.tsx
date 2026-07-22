import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import AboutPreview from "@/components/sections/AboutPreview";
import ServicesGrid from "@/components/sections/ServicesGrid";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Stats from "@/components/sections/Stats";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Sustainable Architecture Studio, Colombo",
  description:
    "Architecture, landscape and interiors practice designing from climate and site ecology outward. Based in Colombo, Sri Lanka since 2007.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesGrid />
      <FeaturedProjects />
      <Stats />
      <CTASection />
    </>
  );
}
