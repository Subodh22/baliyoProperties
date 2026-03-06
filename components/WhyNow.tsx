"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const sentences = [
  "First movers in any market win disproportionately.",
  "The developers who move now will not just save time.",
  "They will operate in a different league to everyone who waited.",
  "That gap, once it opens, does not close.",
];

export default function WhyNow() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="bg-background py-[100px] md:py-[200px] px-6"
    >
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <motion.h2
          className="font-cormorant text-[48px] md:text-[80px] text-white leading-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          The window is open.
        </motion.h2>

        <div className="mt-12 flex flex-col gap-4">
          {sentences.map((sentence, i) => (
            <motion.p
              key={i}
              className="font-dm text-[18px] text-text-muted leading-[2] max-w-[520px]"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 + i * 0.12 }}
            >
              {sentence}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
