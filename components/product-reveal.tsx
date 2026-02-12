"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export function ProductReveal() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.4], [0.6, 1]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const imageY = useTransform(scrollYProgress, [0, 0.5], ["10%", "0%"]);
  const glowOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 0.6]);

  return (
    <section
      ref={containerRef}
      id="product"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 py-32 md:py-48"
    >
      {/* Neon glow behind product */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px] md:h-[700px] md:w-[700px]"
        style={{
          background:
            "radial-gradient(circle, hsl(0 72% 51% / 0.2) 0%, transparent 70%)",
          opacity: glowOpacity,
        }}
        aria-hidden="true"
      />

      {/* Product image */}
      <motion.div
        className="relative z-10 w-full max-w-lg md:max-w-2xl"
        style={{
          scale: imageScale,
          opacity: imageOpacity,
          y: imageY,
        }}
      >
        {/* Neon border frame */}
        <div className="relative overflow-hidden rounded-2xl border border-foreground/5 p-1">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon/20 via-transparent to-neon/10 opacity-50" />
          <div className="relative overflow-hidden rounded-xl bg-card">
            <Image
              src="/images/device.jpg"
              alt="Void X1 device showcasing transparent design with LED dot matrix"
              width={1200}
              height={800}
              className="h-auto w-full"
              priority
            />
          </div>
        </div>

        {/* Product label */}
        <motion.div
          className="mt-8 flex items-center justify-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="h-px flex-1 bg-border" />
          <span className="font-mono text-[10px] tracking-[0.4em] text-muted-foreground uppercase">
            Void X1 / 2026
          </span>
          <div className="h-px flex-1 bg-border" />
        </motion.div>
      </motion.div>
    </section>
  );
}
