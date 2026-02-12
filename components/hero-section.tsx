"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MagneticButton } from "./magnetic-button";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Animated gradient glow behind hero text */}
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <motion.div
          className="h-[600px] w-[600px] rounded-full opacity-20 blur-[120px] md:h-[800px] md:w-[800px]"
          style={{
            background:
              "radial-gradient(circle, hsl(0 72% 51% / 0.4) 0%, hsl(0 72% 51% / 0.1) 40%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center text-center"
        style={{ y, opacity, scale }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8 flex items-center gap-3"
        >
          <div className="h-px w-8 bg-neon/50" />
          <span className="font-mono text-[10px] tracking-[0.4em] text-neon/80 uppercase">
            Introducing
          </span>
          <div className="h-px w-8 bg-neon/50" />
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden">
          <motion.h1
            className="text-6xl font-bold leading-[0.9] tracking-tighter text-foreground md:text-[10rem] lg:text-[13rem]"
            initial={{ y: "120%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
          >
            VOID
          </motion.h1>
        </div>

        <div className="overflow-hidden">
          <motion.h1
            className="text-6xl font-bold leading-[0.9] tracking-tighter text-foreground md:text-[10rem] lg:text-[13rem]"
            initial={{ y: "120%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 1, 0.5, 1] }}
          >
            <span className="bg-gradient-to-r from-foreground via-neon to-foreground bg-clip-text text-transparent">
              X1
            </span>
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          className="mt-8 max-w-md font-mono text-sm leading-relaxed tracking-wide text-muted-foreground md:mt-12 md:max-w-lg md:text-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          The future, stripped bare. No noise. No excess.
          <br />
          Just the essential.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="mt-10 flex flex-col items-center gap-4 md:mt-16 md:flex-row md:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <MagneticButton variant="primary">Pre-Order Now</MagneticButton>
          <MagneticButton variant="outline">Watch Film</MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          className="flex flex-col items-center gap-3"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="font-mono text-[9px] tracking-[0.4em] text-muted-foreground uppercase">
            Scroll to reveal
          </span>
          <div className="h-10 w-px bg-gradient-to-b from-muted-foreground/50 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
