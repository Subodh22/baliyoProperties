"use client";

import { motion } from "framer-motion";

const headlineLines = [
  { text: "Property development", italic: true, color: "text-accent", size: "text-[52px] md:text-[96px]" },
  { text: "moves slow.", italic: false, color: "text-white", size: "text-[52px] md:text-[96px]" },
  { text: "We are changing that.", italic: true, color: "text-text-muted", size: "text-[40px] md:text-[72px]" },
];

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-between">
      {/* Top content */}
      <div className="flex flex-col items-center text-center pt-[140px] px-6">

        {/* Main headline */}
        <div className="flex flex-col items-center gap-2 leading-tight">
          {headlineLines.map((line, i) => (
            <motion.span
              key={i}
              className={`font-cormorant ${line.size} ${line.color} ${line.italic ? "italic" : ""} block`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 + i * 0.2 }}
            >
              {line.text}
            </motion.span>
          ))}
        </div>

        {/* Subheadline */}
        <motion.p
          className="mt-10 font-mono text-[11px] uppercase tracking-[3px] text-text-muted max-w-sm leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 1.0 }}
        >
          From site to decision — powered by AI
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 1.2 }}
          className="mt-12"
        >
          <a
            href="#contact"
            className="inline-block font-mono text-[12px] uppercase tracking-[2px] text-accent border border-accent px-10 py-4 hover:bg-accent hover:text-background transition-all duration-300"
          >
            Book a call
          </a>
        </motion.div>
      </div>

      {/* Bottom row */}
      <div className="flex items-end justify-between px-6 pb-10">
        <motion.span
          className="font-mono text-[11px] text-text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.5 }}
        >
          Melbourne, VIC — 2026
        </motion.span>

        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.5 }}
        >
          <div className="relative w-px h-10 bg-text-muted/30">
            <motion.div
              className="absolute top-0 left-0 w-px h-3 bg-accent"
              animate={{ y: [0, 28, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
