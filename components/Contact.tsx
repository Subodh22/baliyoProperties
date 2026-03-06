"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import AnimateOnScroll from "./AnimateOnScroll";

const CAL_USERNAME = "subodh-maharjan-sux0fu";

export default function Contact() {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "contact" });
      cal("ui", {
        theme: "dark",
        styles: { branding: { brandColor: "#c9a84c" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <section
      id="contact"
      className="bg-surface py-20 md:py-[160px] px-6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-20 items-start">
        {/* Left — copy */}
        <AnimateOnScroll className="md:pr-20">
          <span className="font-mono text-[11px] text-accent tracking-[4px] uppercase block mb-6">
            Get in touch
          </span>
          <h2 className="font-cormorant text-[64px] text-white leading-[1.1]">
            Let&apos;s talk.
          </h2>
          <div className="mt-8 flex flex-col gap-4">
            <p className="font-dm text-[16px] text-text-muted leading-[2]">
              We are working with a small number of Melbourne developers right
              now.
            </p>
            <p className="font-dm text-[16px] text-text-muted leading-[2]">
              No pitch. No software to buy. Just a conversation about what is
              possible.
            </p>
            <p className="font-dm text-[16px] text-text-muted leading-[2]">
              If the timing is right — book 15 minutes below.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="mailto:hello@baliyo.com"
              className="font-dm text-[14px] text-accent hover:underline"
            >
              hello@baliyo.com
            </a>
            <a
              href="https://www.linkedin.com/company/baliyo"
              target="_blank"
              rel="noopener noreferrer"
              className="font-dm text-[14px] text-accent hover:underline"
            >
              LinkedIn
            </a>
          </div>
        </AnimateOnScroll>

        {/* Right — booking card */}
        <AnimateOnScroll delay={0.15} className="mt-12 md:mt-0">
          <div
            className="bg-background border border-border p-10"
            style={{ borderTop: "2px solid #c9a84c" }}
          >
            <span className="font-mono text-[11px] text-accent tracking-[2px]">
              15 MIN
            </span>
            <h3 className="font-cormorant text-[36px] text-white mt-4 leading-tight">
              Discovery call.
            </h3>
            <p className="font-dm text-[15px] text-text-muted leading-[1.9] mt-4">
              A short conversation. We will look at where your time is going and
              whether there is a fit.
            </p>

            {/* Call details */}
            <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-text-muted tracking-[2px] uppercase">
                  Duration
                </span>
                <span className="font-dm text-[13px] text-text-primary">
                  15 minutes
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-text-muted tracking-[2px] uppercase">
                  Format
                </span>
                <span className="font-dm text-[13px] text-text-primary">
                  Google Meet
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-text-muted tracking-[2px] uppercase">
                  Cost
                </span>
                <span className="font-dm text-[13px] text-text-primary">
                  Free
                </span>
              </div>
            </div>

            {/* CTA button — opens Cal.com popup */}
            <button
              data-cal-namespace="contact"
              data-cal-link={CAL_USERNAME}
              data-cal-config='{"layout":"month_view"}'
              className="mt-8 w-full font-mono text-[12px] uppercase tracking-[2px] text-accent border border-accent py-4 hover:bg-accent hover:text-background transition-all duration-300 min-h-[44px]"
            >
              Book 15 minutes
            </button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
