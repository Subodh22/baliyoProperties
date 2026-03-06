"use client";

import AnimateOnScroll from "./AnimateOnScroll";

export default function Observation() {
  return (
    <section
      id="what-we-do"
      className="bg-background py-20 md:py-[160px] px-6"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Pull quote */}
        <AnimateOnScroll>
          <blockquote className="font-cormorant italic text-[28px] md:text-[42px] text-white leading-[1.4] max-w-[800px]">
            &ldquo;A lot of this industry is still done manually. Most
            developers know it. Few are doing anything about it.&rdquo;
          </blockquote>
        </AnimateOnScroll>

        {/* Gold rule */}
        <AnimateOnScroll delay={0.1}>
          <div className="w-[60px] h-px bg-accent my-12" />
        </AnimateOnScroll>

        {/* Two column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] text-left w-full">
          {/* Left — Everyone else */}
          <AnimateOnScroll delay={0.15}>
            <span className="font-mono text-[11px] text-text-muted tracking-[3px] uppercase mb-4 block">
              Everyone else
            </span>
            <h3 className="font-cormorant text-[28px] text-white">
              Still doing it the slow way.
            </h3>
            <p className="font-dm text-[15px] text-text-muted leading-[1.9] mt-4">
              Manual processes. Weeks where there should be hours. Deals lost to
              developers who got there first.
            </p>
          </AnimateOnScroll>

          {/* Right — First movers */}
          <AnimateOnScroll delay={0.25}>
            <span className="font-mono text-[11px] text-accent tracking-[3px] uppercase mb-4 block">
              First movers
            </span>
            <h3 className="font-cormorant text-[28px] text-accent">
              Pulling away from the pack.
            </h3>
            <p className="font-dm text-[15px] text-text-muted leading-[1.9] mt-4">
              Moving faster. Deciding quicker. Seeing more. Building an
              advantage that compounds every single month.
            </p>
          </AnimateOnScroll>
        </div>

        {/* Bottom statement */}
        <AnimateOnScroll delay={0.3}>
          <p className="font-cormorant italic text-[32px] text-accent mt-20">
            First mover advantage here is not small.
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
