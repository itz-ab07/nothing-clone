"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const specs = [
  { label: "Display", value: '6.7"', detail: "AMOLED 120Hz LTPO" },
  { label: "Processor", value: "N2", detail: "Custom neural chip" },
  { label: "Memory", value: "16GB", detail: "LPDDR5X unified" },
  { label: "Battery", value: "5500", detail: "mAh all-day power" },
];

function SpecCard({
  spec,
  index,
}: {
  spec: (typeof specs)[0];
  index: number;
}) {
  return (
    <motion.div
      className="group relative overflow-hidden border border-border bg-card/50 p-8 transition-all duration-500 hover:border-neon/30 md:p-10"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon/[0.03] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10">
        <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
          {spec.label}
        </span>
        <div className="mt-4 text-5xl font-bold tracking-tighter text-foreground md:text-6xl">
          {spec.value}
        </div>
        <p className="mt-3 font-mono text-xs tracking-wide text-muted-foreground">
          {spec.detail}
        </p>
      </div>

      {/* Corner accent */}
      <div className="absolute right-0 top-0 h-px w-12 bg-gradient-to-l from-neon/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute right-0 top-0 h-12 w-px bg-gradient-to-b from-neon/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}

export function SpecsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.5], ["20%", "0%"]);

  return (
    <section
      ref={containerRef}
      id="specs"
      className="relative px-6 py-32 md:px-12 md:py-48"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div className="mb-20 md:mb-32" style={{ y: headingY }}>
          <motion.span
            className="font-mono text-[10px] tracking-[0.4em] text-neon/80 uppercase"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Technical specifications
          </motion.span>
          <motion.h2
            className="mt-4 text-4xl font-bold leading-none tracking-tighter text-foreground md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 }}
          >
            Built for
            <br />
            <span className="text-muted-foreground">the obsessed.</span>
          </motion.h2>
        </motion.div>

        {/* Spec grid */}
        <div className="grid grid-cols-1 gap-px md:grid-cols-2 lg:grid-cols-4">
          {specs.map((spec, index) => (
            <SpecCard key={spec.label} spec={spec} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
