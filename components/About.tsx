"use client";

import AnimateOnScroll from "./AnimateOnScroll";

const paragraphs = [
  "We bring AI into property development.",
  "Not in a vague, future-is-AI way.",
  "Right now. Real workflows. Real speed.",
  "The developers we work with move faster than their competitors. See opportunities earlier. Spend less time on work that should not be manual.",
  "We are looking for Melbourne developers who want that edge before everyone else catches up.",
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-surface py-20 md:py-[160px] px-6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
        {/* Left — decorative number */}
        <div className="hidden md:flex items-start justify-center">
          <span
            className="font-cormorant text-[200px] leading-none text-accent select-none"
            style={{ opacity: 0.1 }}
          >
            01
          </span>
        </div>

        {/* Right — content */}
        <AnimateOnScroll>
          <span className="font-mono text-[11px] text-accent tracking-[4px] uppercase">
            About
          </span>

          <h2 className="font-cormorant text-[52px] text-text-primary mt-4 leading-tight">
            What we do.
          </h2>

          <div className="mt-8 flex flex-col gap-6">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className="font-dm text-[16px] text-text-muted leading-[2]"
              >
                {p}
              </p>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
