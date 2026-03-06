"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const cards = [
  {
    number: "01",
    title: "We come in.",
    body: "We look at how your business actually runs. Where the time goes. Where the slowdowns are.",
  },
  {
    number: "02",
    title: "We build the edge.",
    body: "We use AI to cut the manual work. You move faster. Your competitors do not know why.",
  },
  {
    number: "03",
    title: "You pull ahead.",
    body: "The gap between you and the market widens every month. That is the whole point.",
  },
];

function Card({ number, title, body, delay }: { number: string; title: string; body: string; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      whileHover={{ y: -4 }}
      className="bg-background border border-border p-10 cursor-default transition-colors duration-300 hover:border-[#2e2e42] group"
      style={{ borderTop: "2px solid #c9a84c" }}
    >
      <span className="font-mono text-[11px] text-accent tracking-[2px]">
        {number}
      </span>
      <h3 className="font-cormorant text-[28px] text-white mt-6">
        {title}
      </h3>
      <p className="font-dm text-[15px] text-text-muted leading-[1.9] mt-4">
        {body}
      </p>
    </motion.div>
  );
}

export default function Exchange() {
  return (
    <section
      id="the-exchange"
      className="bg-surface py-20 md:py-[160px] px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <span className="font-mono text-[11px] text-accent tracking-[4px] uppercase block mb-4">
            What working with us looks like
          </span>
          <h2 className="font-cormorant text-[64px] text-white leading-tight">
            The Exchange.
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <Card key={card.number} {...card} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
