"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MagneticButton } from "./magnetic-button";

export function PreorderSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section
      ref={containerRef}
      id="preorder"
      className="relative flex min-h-[80vh] items-center justify-center px-6 py-32 md:py-48"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="h-[400px] w-[400px] rounded-full bg-neon/[0.06] blur-[120px] md:h-[600px] md:w-[600px]" />
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center text-center"
        style={{ y }}
      >
        <motion.span
          className="mb-6 font-mono text-[10px] tracking-[0.4em] text-neon/80 uppercase"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Limited first edition
        </motion.span>

        <motion.h2
          className="text-5xl font-bold leading-none tracking-tighter text-foreground md:text-8xl lg:text-9xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Join the
          <br />
          <span className="bg-gradient-to-r from-neon via-foreground to-neon bg-clip-text text-transparent">
            void.
          </span>
        </motion.h2>

        <motion.p
          className="mt-8 max-w-md font-mono text-sm leading-relaxed tracking-wide text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Be among the first 1,000 to experience what comes after everything
          else.
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col items-center gap-4 md:flex-row md:gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <MagneticButton variant="primary">Reserve Yours</MagneticButton>
          <MagneticButton variant="outline">Notify Me</MagneticButton>
        </motion.div>

        <motion.p
          className="mt-8 font-mono text-[10px] tracking-[0.3em] text-muted-foreground/60 uppercase"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          Starting at $799 / Ships Q3 2026
        </motion.p>
      </motion.div>
    </section>
  );
}
