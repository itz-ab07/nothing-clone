"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12 md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="h-1.5 w-1.5 rounded-full bg-neon" />
          <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground uppercase">
            Void
          </span>
        </motion.div>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {["Privacy", "Terms", "Press", "Careers", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase transition-colors hover:text-foreground"
            >
              {item}
            </a>
          ))}
        </motion.div>

        <motion.span
          className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground/40 uppercase"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          &copy; 2026 Void Technologies
        </motion.span>
      </div>
    </footer>
  );
}
