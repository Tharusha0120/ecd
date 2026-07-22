"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import GradientPanel from "@/components/ui/GradientPanel";
import { PROJECTS } from "@/lib/data";

export default function ProjectsGrid() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))],
    []
  );
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-content px-6 sm:px-10 lg:px-16">
        <div
          className="flex flex-wrap gap-3"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              aria-pressed={active === cat}
              className={`rounded-full border px-5 py-2 text-sm font-medium tracking-wide transition-colors duration-300 ${
                active === cat
                  ? "border-charcoal bg-charcoal text-white"
                  : "border-line text-charcoal-soft hover:border-charcoal/40 hover:text-charcoal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                id={project.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group scroll-mt-28"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-700 ease-studio group-hover:scale-105">
  <Image src={project.image} alt={project.title} fill className="object-cover" />
</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/85 via-charcoal-deep/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="eyebrow text-primary-light">
                      {project.category} — {project.year}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-medium text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/60">{project.location}</p>
                  </div>
                  <ArrowUpRight
                    className="absolute right-5 top-5 h-5 w-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
