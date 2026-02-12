"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function Navbar() {
  const { scrollY } = useScroll();
  const backdropBlur = useTransform(scrollY, [0, 100], [0, 20]);
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.6]);
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 0.1]);

  return (
    <motion.nav
      className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-5 md:px-12"
      style={{
        backdropFilter: useTransform(backdropBlur, (v) => `blur(${v}px)`),
        WebkitBackdropFilter: useTransform(
          backdropBlur,
          (v) => `blur(${v}px)`
        ),
        backgroundColor: useTransform(
          bgOpacity,
          (v) => `rgba(0, 0, 0, ${v})`
        ),
        borderBottom: useTransform(
          borderOpacity,
          (v) => `1px solid rgba(255, 255, 255, ${v})`
        ),
      }}
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex items-center gap-2"
      >
        <div className="h-2 w-2 rounded-full bg-neon animate-glow-pulse" />
        <span className="font-mono text-xs tracking-[0.3em] text-foreground uppercase">
          Void
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="hidden items-center gap-10 md:flex"
      >
        {["Product", "Specs", "Philosophy", "Preorder"].map((item, i) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="relative font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:text-foreground"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
          >
            {item}
          </motion.a>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <span className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
          2026
        </span>
      </motion.div>
    </motion.nav>
  );
}
