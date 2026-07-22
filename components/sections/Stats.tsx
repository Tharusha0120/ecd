"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { Building2 } from "lucide-react";
import { STATS } from "@/lib/data";

function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const numericMatch = value.match(/[\d.]+/);
    const suffix = value.replace(/[\d.]+/, "");
    if (!numericMatch) {
      setDisplay(value);
      return;
    }
    const target = parseFloat(numericMatch[0]);
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        const isDecimal = numericMatch[0].includes(".");
        setDisplay((isDecimal ? v.toFixed(1) : Math.round(v).toString()) + suffix);
      },
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="font-heading text-4xl font-medium text-charcoal sm:text-5xl">
      {display}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-[#F0EFEA] py-16 sm:py-20">
      <Building2
        className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 text-charcoal/[0.04] sm:h-80 sm:w-80"
        strokeWidth={0.6}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-content px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <StatValue value={stat.value} />
              <p className="mt-2 text-xs uppercase tracking-widest2 text-charcoal-soft sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
