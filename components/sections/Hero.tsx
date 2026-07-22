"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import GradientPanel from "@/components/ui/GradientPanel";
import { STATS } from "@/lib/data";

export default function Hero() {
  const sideStats = STATS.slice(0, 3);

  return (
    <section className="relative flex h-svh min-h-[640px] w-full items-stretch overflow-hidden bg-charcoal-deep">
      <div className="absolute inset-0">
        <Image
    src="/images/hero.png"
    alt="Sustainable architecture project by Eco Design Consultancy"
    fill
    priority
    className="object-cover"
  />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-charcoal-deep/50 to-charcoal-deep/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-deep/50 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 flex w-full max-w-content flex-1 flex-col justify-end px-6 pb-16 pt-32 mx-auto sm:px-10 sm:pb-24 lg:flex-row lg:items-end lg:justify-between lg:px-16">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow mb-6 flex items-center gap-3 text-primary-light"
          >
            <span className="h-px w-8 bg-primary-light" aria-hidden="true" />
            Sustainable Architecture
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="max-w-2xl text-balance font-heading text-[2.75rem] font-medium leading-[1.05] text-white sm:text-6xl md:text-[4.5rem]"
          >
            Designing Spaces.
            <br />
            Inspiring Tomorrow.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            className="mt-7 max-w-md text-base leading-relaxed text-white/70 sm:text-lg"
          >
            We create architecture that balances innovation, functionality
            and environmental responsibility.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-colors duration-300 hover:bg-primary-dark"
            >
              View projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
            >
              Contact us
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="mt-14 w-full max-w-[220px] shrink-0 divide-y divide-white/15 rounded-sm bg-charcoal-deep/60 backdrop-blur-md lg:mt-0"
        >
          {sideStats.map((stat) => (
            <div key={stat.label} className="px-6 py-5">
              <p className="font-heading text-3xl font-medium text-white">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-widest2 text-white/60">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
