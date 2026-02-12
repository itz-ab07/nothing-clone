"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function PhilosophySection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);
  const lineWidth = useTransform(scrollYProgress, [0.1, 0.5], ["0%", "100%"]);

  const words = "We believe technology should disappear. Not behind complexity, but into clarity. Every pixel, every component, every interaction — stripped to its essence.".split(" ");

  return (
    <section
      ref={containerRef}
      id="philosophy"
      className="relative flex min-h-screen items-center px-6 py-32 md:px-12 md:py-48"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div style={{ y: textY }}>
          <motion.span
            className="mb-8 block font-mono text-[10px] tracking-[0.4em] text-neon/80 uppercase"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Our philosophy
          </motion.span>

          <p className="text-3xl font-bold leading-snug tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {words.map((word, index) => (
              <motion.span
                key={index}
                className="mr-[0.3em] inline-block"
                initial={{ opacity: 0.15 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.03,
                }}
              >
                {word}
              </motion.span>
            ))}
          </p>

          {/* Animated line divider */}
          <motion.div
            className="mt-16 h-px bg-gradient-to-r from-neon/50 via-foreground/20 to-transparent"
            style={{ width: lineWidth }}
          />

          <motion.div
            className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            {[
              {
                number: "01",
                title: "Transparency",
                text: "What you see is what you get. Every layer visible.",
              },
              {
                number: "02",
                title: "Essentialism",
                text: "We remove everything unnecessary until only truth remains.",
              },
              {
                number: "03",
                title: "Futurism",
                text: "Technology as poetry. Hardware as art.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + i * 0.2 }}
              >
                <span className="font-mono text-[10px] tracking-[0.3em] text-neon/60">
                  {item.number}
                </span>
                <h3 className="mt-3 text-lg font-bold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
