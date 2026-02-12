"use client";

import { motion } from "framer-motion";

export function MarqueeSection() {
  const items = [
    "Neural Processing",
    "Transparent Design",
    "Zero Latency",
    "Infinite Canvas",
    "Pure Hardware",
    "Sensory Interface",
  ];

  return (
    <section className="relative overflow-hidden border-y border-border py-8" aria-label="Feature highlights">
      <div className="flex">
        <motion.div
          className="flex shrink-0 gap-8"
          animate={{ x: [0, -1440] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...items, ...items, ...items].map((item, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-4 whitespace-nowrap font-mono text-sm tracking-[0.2em] text-muted-foreground/40 uppercase"
            >
              <span className="h-1 w-1 rounded-full bg-neon/40" aria-hidden="true" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
